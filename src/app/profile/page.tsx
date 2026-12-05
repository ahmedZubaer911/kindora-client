"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login?callbackUrl=/profile");
      return;
    }

    if (session?.user) {
      setName(session.user.name || "");
      setImage(session.user.image || "");
    }
  }, [session, isPending, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name is required.");
      return;
    }
    const currentName = session?.user?.name || "";
    const currentImage = session?.user?.image || "";

    const nameChanged = name.trim() !== currentName;
    const imageChanged = image.trim() !== currentImage;

    if (!nameChanged && !imageChanged) {
      toast.info("No changes were made to your profile.");
      return;
    }

    if (image.trim()) {
      try {
        new URL(image);
      } catch {
        toast.error("Please enter a valid profile image URL.");
        return;
      }
    }

    try {
      setSaving(true);

      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim() || null,
      });

      if (error) {
        throw new Error(error.message || "Failed to update profile.");
      }

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update profile.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (isPending || !session) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  return (
    <section className="min-h-[70vh] px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Your Account
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">My Profile</h1>
          <p className="mt-3 text-muted-foreground">
            Keep your profile information up to date.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          <div className="flex flex-col items-center gap-3">
            {image.trim() ? (
              <div className="relative h-24 w-24 overflow-hidden rounded-full border border-border">
                <Image
                  src={image}
                  alt="Profile preview"
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="96px"
                />
              </div>
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-white">
                {name.charAt(0).toUpperCase() || "U"}
              </div>
            )}

            <p className="text-sm text-muted-foreground">Profile picture</p>
          </div>

          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">
              Display Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={session.user.email}
              disabled
              className="w-full cursor-not-allowed rounded-lg border border-border bg-secondary px-4 py-3 text-muted-foreground"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Your email address cannot be changed here.
            </p>
          </div>

          <div>
            <label htmlFor="image" className="mb-2 block text-sm font-medium">
              Profile Image URL
            </label>
            <input
              id="image"
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              placeholder="https://example.com/profile.jpg"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Enter a publicly accessible image URL. Leave empty to use your
              initials.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </form>
      </div>
    </section>
  );
}
