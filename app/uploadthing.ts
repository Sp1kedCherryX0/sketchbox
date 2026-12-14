import { generateUploadDropzone } from '@uploadthing/react';
import type { OurFileRouter } from './api/uploadthing/core';
export const UploadDropzone = generateUploadDropzone<OurFileRouter>();
