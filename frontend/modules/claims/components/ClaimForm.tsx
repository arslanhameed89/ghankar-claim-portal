'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CAUSE_OPTIONS, CauseOfOccurrence } from '@/types/common.types';
import { ClaimFormData } from '../types';
import { DocumentUpload } from './DocumentUpload';
import { useFileUpload } from '../hooks';

interface ClaimFormProps {
  policyId: string;
  onSubmit: (data: ClaimFormData, files: File[]) => void;
  isSubmitting: boolean;
}

interface FormErrors {
  dateOfOccurrence?: string;
  location?: string;
  cause?: string;
  description?: string;
}

export function ClaimForm({ policyId, onSubmit, isSubmitting }: ClaimFormProps) {
  const [formData, setFormData] = useState<ClaimFormData>({
    policyId,
    dateOfOccurrence: '',
    location: '',
    cause: '',
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const { files, addFiles, removeFile, error: fileError } = useFileUpload();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.dateOfOccurrence) {
      newErrors.dateOfOccurrence = 'Date of occurrence is required';
    } else {
      const selectedDate = new Date(formData.dateOfOccurrence);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      if (selectedDate > today) {
        newErrors.dateOfOccurrence = 'Date cannot be in the future';
      }
    }

    if (!formData.location || formData.location.trim().length < 3) {
      newErrors.location = 'Location must be at least 3 characters';
    }

    if (!formData.cause) {
      newErrors.cause = 'Please select a cause of occurrence';
    }

    if (!formData.description || formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit(formData, files);
  };

  const handleInputChange = (
    field: keyof ClaimFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Policy ID (Read-only) */}
      <div className="space-y-2">
        <Label htmlFor="policyId">Policy ID</Label>
        <Input
          id="policyId"
          value={formData.policyId}
          disabled
          className="bg-gray-50"
        />
      </div>

      {/* Date of Occurrence */}
      <div className="space-y-2">
        <Label htmlFor="dateOfOccurrence">
          Date of Occurrence <span className="text-red-500">*</span>
        </Label>
        <Input
          id="dateOfOccurrence"
          type="date"
          value={formData.dateOfOccurrence}
          onChange={(e) => handleInputChange('dateOfOccurrence', e.target.value)}
          max={new Date().toISOString().split('T')[0]}
          disabled={isSubmitting}
        />
        {errors.dateOfOccurrence && (
          <p className="text-sm text-red-500">{errors.dateOfOccurrence}</p>
        )}
      </div>

      {/* Location */}
      <div className="space-y-2">
        <Label htmlFor="location">
          Location <span className="text-red-500">*</span>
        </Label>
        <Input
          id="location"
          placeholder="Enter incident location"
          value={formData.location}
          onChange={(e) => handleInputChange('location', e.target.value)}
          disabled={isSubmitting}
        />
        {errors.location && (
          <p className="text-sm text-red-500">{errors.location}</p>
        )}
      </div>

      {/* Cause of Occurrence */}
      <div className="space-y-2">
        <Label htmlFor="cause">
          Cause of Occurrence <span className="text-red-500">*</span>
        </Label>
        <Select
          value={formData.cause}
          onValueChange={(value) => handleInputChange('cause', value)}
          disabled={isSubmitting}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select cause of occurrence" />
          </SelectTrigger>
          <SelectContent>
            {CAUSE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.cause && (
          <p className="text-sm text-red-500">{errors.cause}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">
          Description <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Describe the incident in detail..."
          rows={4}
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          disabled={isSubmitting}
        />
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description}</p>
        )}
      </div>

      {/* Document Upload */}
      <div className="space-y-2">
        <Label>Supporting Documents (Optional)</Label>
        <DocumentUpload
          files={files}
          onFilesChange={addFiles}
          onRemoveFile={removeFile}
          error={fileError}
          disabled={isSubmitting}
        />
      </div>

      {/* Submit Button */}
      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Claim'}
      </Button>
    </form>
  );
}
