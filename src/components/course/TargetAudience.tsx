type TargetAudienceProps = {
  data: string[];
};

export default function TargetAudience({ data }: TargetAudienceProps) {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Who this course is for</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Perfect for learners at various stages of their career journey
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((audience, index) => (
            <div 
              key={index}
              className="rounded-xl border border-gray-200 bg-gray-50 p-6 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-center justify-center h-12 w-12 mb-4">
                <div className="rounded-full bg-gradient-to-br from-green-500 to-blue-600 p-3">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-4 0 4 4 0 11-4 0 4-4m6 2a2 2 0 012-2 2 2 2 2-2" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 text-center">{audience}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
