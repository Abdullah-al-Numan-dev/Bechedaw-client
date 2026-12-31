export async function uploadImage(file: File) {
  if (file.size > 2 * 1024 * 1024) throw new Error("Choose an image under 2 MB");

  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: "POST", body },
  );
  if (!response.ok) throw new Error("Image upload failed");
  return (await response.json()).secure_url as string;
}