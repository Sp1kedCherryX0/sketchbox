import { createUploadthing, type FileRouter } from 'uploadthing/next';
const f = createUploadthing();

// Unterrichts-Demo: ohne Benutzerkonto, nur öffentliche Testbilder.
export const ourFileRouter = {
  imageUploader: f({ image: { maxFileSize: '4MB', maxFileCount: 1 } })
    .onUploadComplete(async ({ file }) => ({ url: file.ufsUrl })),
} satisfies FileRouter;
export type OurFileRouter = typeof ourFileRouter;
