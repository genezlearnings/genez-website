type WhatYouLearnProps = {
  data: string[];
};

export default function WhatYouLearn({ data }: WhatYouLearnProps) {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What you'll learn</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Master the essential skills and knowledge needed to excel in your career
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {data.map((item, index) => (
            <div 
              key={index} 
              className="rounded-xl border border-gray-200 bg-gray-50 p-6 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-900 font-medium">{item}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
