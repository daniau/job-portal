import Link from "next/link"

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <h2 className="text-2xl font-bold">Job not found</h2>
      <p className="text-gray-500">
        The job you are looking for does not exist or may have been removed.
      </p>
      <Link
        href="/jobs"
        className="rounded-md bg-[#338573] px-4 py-2 text-white transition-colors duration-300 hover:bg-[#266a5a]"
      >
        Browse all jobs
      </Link>
    </div>
  )
}