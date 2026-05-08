type ToolsCoveredProps = {
  data: string[];
};

export default function ToolsCovered({ data }: ToolsCoveredProps) {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Tools you'll master</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Industry-standard software and platforms used by professionals
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((tool, index) => (
            <div 
              key={index}
              className="rounded-xl border border-gray-200 bg-gray-50 p-6 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-center justify-center h-16 w-16 mb-4">
                <div className="rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 p-3">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2h.01M9 9l3 3m0 0l-3-3m3 3V9" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 text-center">{tool}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
