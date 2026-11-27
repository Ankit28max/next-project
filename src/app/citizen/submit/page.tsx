'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Alert } from '@/components/ui/alert';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Send,
  UploadCloud,
  X,
} from 'lucide-react';

const LeafletLocationPicker = dynamic(
  () => import('@/components/maps/LeafletLocationPicker'),
  {
    ssr: false,
    loading: () => (
      <div className="h-64 w-full rounded-xl bg-neutral-100 border border-black/[0.08] flex items-center justify-center text-xs text-ink-muted">
        Loading interactive map…
      </div>
    ),
  }
);

interface UploadedImageItem {
  storageUrl: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  imageHash?: string;
}

export default function SubmitGrievancePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Wizard Steps: 1: Details, 2: Evidence, 3: Location, 4: Review
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [urgencyDeclared, setUrgencyDeclared] = useState(false);
  const [images, setImages] = useState<UploadedImageItem[]>([]);
  const [address, setAddress] = useState('');
  const [addressManuallyEdited, setAddressManuallyEdited] = useState(false);
  const [latitude, setLatitude] = useState<number>(28.6139);
  const [longitude, setLongitude] = useState<number>(77.209);
  const [consentGiven, setConsentGiven] = useState(true);

  // Dynamic Options
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [submissionResult, setSubmissionResult] = useState<{
    referenceNumber: string;
    id: string;
    aiSummary?: {
      category?: string;
      department?: string;
      priority?: string;
      confidence?: number;
    };
  } | null>(null);

  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json().catch(() => null);
        if (data?.success && data.data?.categories) {
          setCategories(data.data.categories);
        }
      } catch {
        console.error('Failed to load categories');
      }
    }
    loadCategories();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Failed to upload image');
      }

      setImages((prev) => [...prev, data.data]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Image upload failed. Please try another photo.');
    } finally {
      setIsUploading(false);
      // Reset file input so the same file can be re-selected after removal
      e.target.value = '';
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleNext = () => {
    setError(null);
    if (currentStep === 1) {
      const trimmedTitle = title.trim();
      const trimmedDesc = description.trim();
      if (trimmedTitle.length < 5 || trimmedTitle.length > 150) {
        setError('Enter a grievance title between 5 and 150 characters');
        return;
      }
      if (trimmedDesc.length < 15 || trimmedDesc.length > 3000) {
        setError('Enter a description between 15 and 3,000 characters');
        return;
      }
    }
    if (currentStep === 3) {
      const trimmedAddr = address.trim();
      if (trimmedAddr.length < 5 || trimmedAddr.length > 500) {
        setError('Enter a street address or landmark (minimum 5 characters)');
        return;
      }
    }
    setCurrentStep((prev) => Math.min(4, prev + 1));
  };

  const handleBack = () => {
    setError(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmitGrievance = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        categoryId: categoryId || undefined,
        address: address.trim(),
        latitude,
        longitude,
        urgencyDeclared,
        consentGiven,
        images,
      };

      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Failed to register grievance');
      }

      setSubmissionResult({
        referenceNumber: data.data.referenceNumber,
        id: data.data.id,
        aiSummary: data.data.aiSummary,
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to process grievance submission');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submissionResult) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <Card className="p-8 text-center space-y-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-medium text-ink">
              Grievance registered
            </h1>
            <p className="text-xs text-ink-secondary">
              Your docket has been logged and routed to the responsible municipal department.
            </p>
          </div>

          <div className="bg-neutral-50 border border-dashed border-black/15 p-5 rounded-xl space-y-1">
            <span className="text-xs text-ink-muted block">
              Case reference number
            </span>
            <span className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-ink block">
              {submissionResult.referenceNumber}
            </span>
            <p className="text-xs text-ink-muted">
              Keep this code to track progress publicly or in your portal.
            </p>
          </div>

          {submissionResult.aiSummary && (
            <div className="text-left bg-neutral-50 p-4 rounded-xl border border-black/[0.08] space-y-3 text-xs">
              <p className="font-medium text-ink">Routing summary</p>
              <dl className="grid grid-cols-2 gap-3 text-ink-secondary">
                <div>
                  <dt className="text-ink-muted">Predicted category</dt>
                  <dd className="font-medium text-ink mt-0.5">{submissionResult.aiSummary.category}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Assigned department</dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {submissionResult.aiSummary.department || 'Under triage'}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Initial priority</dt>
                  <dd className="font-medium text-ink mt-0.5">{submissionResult.aiSummary.priority}</dd>
                </div>
                {submissionResult.aiSummary.confidence != null && (
                  <div>
                    <dt className="text-ink-muted">Classifier confidence</dt>
                    <dd className="font-mono tabular-nums font-medium text-ink mt-0.5">
                      {Math.round(submissionResult.aiSummary.confidence * 100)}%
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href={`/citizen/complaints/${submissionResult.id}`}
              className={buttonVariants({ variant: 'primary', size: 'md', className: 'w-full sm:w-auto' })}
            >
              View docket status
            </Link>
            <Link
              href="/citizen"
              className={buttonVariants({ variant: 'outline', size: 'md', className: 'w-full sm:w-auto' })}
            >
              Return to overview
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Wizard Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-medium tracking-tight text-ink">File a civic grievance</h1>
        <p className="text-xs text-ink-secondary">
          Step {currentStep} of 4 · Provide incident details, photos, and location coordinates
        </p>
      </div>

      {/* Step Indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { step: 1, label: '1. Details' },
          { step: 2, label: '2. Evidence' },
          { step: 3, label: '3. Location' },
          { step: 4, label: '4. Review' },
        ].map((item) => (
          <div
            key={item.step}
            className={`px-3 py-2 rounded-lg text-center text-xs font-medium border transition-colors duration-150 ${
              currentStep === item.step
                ? 'bg-gov-900 text-white border-gov-900'
                : currentStep > item.step
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                : 'bg-white text-ink-muted border-black/[0.08]'
            }`}
          >
            {item.label}
          </div>
        ))}
      </div>

      {error && (
        <Alert variant="danger" title="Check your input">
          {error}
        </Alert>
      )}

      {/* Step 1: Details */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Incident details</CardTitle>
            <CardDescription>
              Describe the problem clearly so the routing engine assigns the right department
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Complaint title *"
              placeholder="Hazardous pothole near Sector 14 Metro Station"
              maxLength={150}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <Select
              label="Civic category (optional)"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              <option value="">Detect category automatically</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>

            <Textarea
              label="Detailed description *"
              placeholder="Describe how long the issue has existed and any risk to traffic, pedestrians, or public health"
              rows={5}
              maxLength={3000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <label className="flex items-start gap-2.5 cursor-pointer p-3 rounded-lg border border-black/[0.08] bg-neutral-50/70 hover:bg-neutral-50 transition-colors">
              <input
                type="checkbox"
                checked={urgencyDeclared}
                onChange={(e) => setUrgencyDeclared(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-black/20 text-gov-900"
              />
              <span className="text-xs text-ink-secondary leading-relaxed">
                Mark as high urgency (immediate risk to public safety, utilities, or health)
              </span>
            </label>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Evidence */}
      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Supporting photo evidence</CardTitle>
            <CardDescription>
              Upload site photographs (JPEG, PNG, or WebP up to 5 MB)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border border-dashed border-black/20 rounded-xl p-6 text-center bg-neutral-50/60 space-y-3">
              <UploadCloud className="mx-auto h-8 w-8 text-ink-muted" strokeWidth={1.5} />
              <div className="space-y-1">
                <p className="text-sm font-medium text-ink">
                  Upload incident photograph
                </p>
                <p className="text-xs text-ink-muted">
                  JPEG, PNG, or WebP · Maximum 5 MB per file
                </p>
              </div>

              <div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  isLoading={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span>Select photo</span>
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </div>
            </div>

            {images.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-medium text-ink block">
                  Attached photos ({images.length})
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((img, idx) => (
                    <div
                      key={`${img.storageUrl}-${idx}`}
                      className="relative rounded-lg border border-black/[0.08] overflow-hidden bg-white"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.storageUrl}
                        alt={img.fileName}
                        className="h-28 w-full object-cover"
                      />
                      <button
                        type="button"
                        aria-label={`Remove ${img.fileName}`}
                        onClick={() => removeImage(idx)}
                        className="absolute top-1.5 right-1.5 bg-black/75 hover:bg-black text-white p-1 rounded-full transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <div className="px-2 py-1.5 text-xs text-ink-secondary truncate bg-white border-t border-black/[0.06]">
                        {img.fileName}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 3: Location */}
      {currentStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Incident location</CardTitle>
            <CardDescription>
              Place a map pin or use GPS so nearby duplicate reports can be grouped accurately
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <LeafletLocationPicker
              initialLat={latitude}
              initialLng={longitude}
              onLocationSelect={(lat, lng, resolvedAddr) => {
                setLatitude(lat);
                setLongitude(lng);
                if (resolvedAddr && (!addressManuallyEdited || !address.trim())) {
                  setAddress(resolvedAddr);
                }
              }}
            />

            <Input
              label="Street address or landmark *"
              placeholder="Near Shop 12, Main Central Market, Sector 4"
              maxLength={500}
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setAddressManuallyEdited(true);
              }}
              helperText="Minimum 5 characters. Refining the street landmark helps field teams locate the site."
              required
            />
          </CardContent>
        </Card>
      )}

      {/* Step 4: Review & Submit */}
      {currentStep === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Review and submit</CardTitle>
            <CardDescription>
              Verify your docket details before submitting to the municipal registry
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-xl border border-black/[0.08] bg-neutral-50/70 p-4 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-ink-muted block">Title</span>
                  <span className="font-medium text-ink text-sm">{title.trim()}</span>
                </div>
                <div>
                  <span className="text-ink-muted block">Urgency</span>
                  <span className={urgencyDeclared ? 'text-red-700 font-medium' : 'text-ink'}>
                    {urgencyDeclared ? 'Declared urgent' : 'Standard'}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-ink-muted block">Description</span>
                <p className="text-ink leading-relaxed mt-0.5">{description.trim()}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-black/[0.06]">
                <div>
                  <span className="text-ink-muted block">Address</span>
                  <span className="text-ink">{address.trim()}</span>
                </div>
                <div>
                  <span className="text-ink-muted block">Coordinates</span>
                  <span className="font-mono tabular-nums text-ink">
                    {latitude.toFixed(5)}, {longitude.toFixed(5)}
                  </span>
                </div>
              </div>

              {images.length > 0 && (
                <div className="pt-3 border-t border-black/[0.06]">
                  <span className="text-ink-muted block mb-1.5">
                    Attached evidence ({images.length})
                  </span>
                  <div className="flex gap-2">
                    {images.map((img, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={`${img.storageUrl}-${i}`}
                        src={img.storageUrl}
                        alt={img.fileName}
                        className="h-12 w-12 object-cover rounded border border-black/10"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer p-3.5 rounded-lg border border-black/[0.08] bg-white">
              <input
                type="checkbox"
                checked={consentGiven}
                onChange={(e) => setConsentGiven(e.target.checked)}
                className="h-4 w-4 rounded border-black/20 text-gov-900 mt-0.5"
                required
              />
              <span className="text-xs text-ink-secondary leading-relaxed">
                I confirm that this report is accurate to the best of my knowledge. Reused photos or spam patterns may be flagged for manual officer verification.
              </span>
            </label>
          </CardContent>
        </Card>
      )}

      {/* Wizard Footer Controls */}
      <div className="flex items-center justify-between pt-2">
        {currentStep > 1 ? (
          <Button type="button" variant="outline" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Back</span>
          </Button>
        ) : (
          <div />
        )}

        {currentStep < 4 ? (
          <Button type="button" variant="primary" onClick={handleNext}>
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        ) : (
          <Button
            type="button"
            variant="primary"
            onClick={handleSubmitGrievance}
            isLoading={isSubmitting}
            disabled={!consentGiven}
          >
            <Send className="h-4 w-4" strokeWidth={1.5} />
            <span>Submit grievance</span>
          </Button>
        )}
      </div>
    </div>
  );
}
