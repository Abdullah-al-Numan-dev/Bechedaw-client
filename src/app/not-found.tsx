import { EmptyShelf } from "@/components/shared/EmptyShelf";
import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";
import { StatusMessage } from "@/components/shared/StatusMessage";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div className="pt-10">
        <EmptyShelf />
      </div>
      <StatusMessage title="Page not found" message="This page may have moved, or the item is already gone." />
      <Footer />
    </>
  );
}