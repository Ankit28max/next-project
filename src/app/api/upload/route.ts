// Next.js Route Handler (POST /api/upload): validates image magic bytes, computes a SHA-256 hash, and stores uploads in Vercel Blob (production) or public/uploads (local dev).
import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { getSessionUser } from '@/lib/auth/session';
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';

export const dynamic = 'force-dynamic';

type DetectedImageType = {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  extension: '.jpg' | '.png' | '.webp';
};

/**
 * Verifies actual image file signature (magic bytes) rather than trusting client headers or filenames.
 */
function detectImageType(buffer: Buffer): DetectedImageType | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mimeType: 'image/jpeg', extension: '.jpg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { mimeType: 'image/png', extension: '.png' };
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { mimeType: 'image/webp', extension: '.webp' };
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 });
    }

    const maxMb = Number(process.env.MAX_UPLOAD_SIZE_MB) || 5;
    const maxSize = maxMb * 1024 * 1024;
    if (file.size === 0 || file.size > maxSize) {
      return NextResponse.json(
        { success: false, error: `File size must be between 1 byte and ${maxMb}MB` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Strictly verify file magic bytes and derive safe extension/MIME from actual content
    const detected = detectImageType(buffer);
    if (!detected) {
      return NextResponse.json(
        { success: false, error: 'Invalid image file. Only genuine JPEG, PNG, and WebP images are allowed.' },
        { status: 400 }
      );
    }

    // Full-buffer SHA-256 digest for reliable duplicate and reused-evidence detection
    const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
    const imageHash = `sha256-${sha256.slice(0, 32)}`;

    const uniqueFileName = `${crypto.randomUUID()}${detected.extension}`;
    let storageUrl: string;

    const blobToken =
      process.env.BLOB_READ_WRITE_TOKEN ||
      Object.entries(process.env).find(
        ([key, val]) => key.endsWith('_READ_WRITE_TOKEN') && Boolean(val)
      )?.[1];

    if (blobToken) {
      // Production (Vercel): the filesystem is read-only, so store images in Vercel Blob.
      const blob = await put(`uploads/${uniqueFileName}`, buffer, {
        access: 'public',
        contentType: detected.mimeType,
        addRandomSuffix: false,
        token: blobToken,
      });
      storageUrl = blob.url;
    } else if (process.env.VERCEL) {
      const blobEnvKeys = Object.keys(process.env).filter(
        (k) => k.includes('BLOB') || k.includes('TOKEN')
      );
      console.error(
        'Missing Vercel Blob token in production. Detected matching env keys:',
        blobEnvKeys
      );
      return NextResponse.json(
        {
          success: false,
          error: 'Blob storage is not configured (missing BLOB_READ_WRITE_TOKEN).',
        },
        { status: 500 }
      );
    } else {
      // Local development: store images under public/uploads.
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, uniqueFileName), buffer);
      storageUrl = `/uploads/${uniqueFileName}`;
    }

    const safeOriginalName = path.basename(file.name).replace(/[^\w.\- ]/g, '_').slice(0, 120);

    return NextResponse.json(
      {
        success: true,
        data: {
          storageUrl,
          fileName: safeOriginalName || uniqueFileName,
          mimeType: detected.mimeType,
          fileSize: buffer.length,
          imageHash,
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process file upload' },
      { status: 500 }
    );
  }
}
