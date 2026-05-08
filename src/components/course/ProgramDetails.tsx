type ProgramDetailsProps = {
  data: {
    duration: string;
    mode: string;
    support: string;
  };
};

export default function ProgramDetails({ data }: ProgramDetailsProps) {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Program Details</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Everything you need to know about the program structure
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
            <div className="flex items-center justify-center h-12 w-12 mb-4">
              <div className="rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-3">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m0 0l-3-3m3 3V8" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Duration</h3>
            <p className="text-gray-700">{data.duration}</p>
          </div>
          
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
            <div className="flex items-center justify-center h-12 w-12 mb-4">
              <div className="rounded-full bg-gradient-to-br from-green-500 to-blue-600 p-3">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17.25L21 12l-4.25-4.25M21 12a9 9 0 11-18 0 9-9m-9 9a2 2 0 002 2m0 0a2 2 0 002-2" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Mode</h3>
            <p className="text-gray-700">{data.mode}</p>
          </div>
          
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
            <div className="flex items-center justify-center h-12 w-12 mb-4">
              <div className="rounded-full bg-gradient-to-br from-purple-500 to-pink-600 p-3">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h14M7 5h14m-9 9h14M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Language Support</h3>
            <p className="text-gray-700">{data.support}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
