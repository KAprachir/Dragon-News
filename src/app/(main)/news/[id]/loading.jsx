export default function Loading() {
  return (
    <main className="container mx-auto my-12 px-4 md:px-0">
      <div className="max-w-4xl mx-auto animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
        
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          {/* Feature Image Skeleton */}
          <div className="w-full h-[400px] bg-gray-200 rounded-lg mb-8"></div>

          {/* Title Skeleton */}
          <div className="h-10 w-3/4 bg-gray-200 rounded mb-6"></div>

          {/* Details Skeleton */}
          <div className="space-y-4 mb-10">
            <div className="h-4 w-full bg-gray-100 rounded"></div>
            <div className="h-4 w-full bg-gray-100 rounded"></div>
            <div className="h-4 w-full bg-gray-100 rounded"></div>
            <div className="h-4 w-2/3 bg-gray-100 rounded"></div>
          </div>

          {/* Button Skeleton */}
          <div className="h-12 w-48 bg-gray-200 rounded"></div>
        </div>
      </div>
    </main>
  );
}
