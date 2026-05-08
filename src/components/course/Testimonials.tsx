type Testimonial = {
  name: string;
  role: string;
  feedback: string;
};

type TestimonialsProps = {
  data: Testimonial[];
};

export default function Testimonials({ data }: TestimonialsProps) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear from our graduates about their learning experience
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.map((testimonial, index) => (
            <div 
              key={index}
              className="rounded-xl border border-gray-200 bg-white p-6 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              
              <blockquote className="text-gray-700 italic">
                "{testimonial.feedback}"
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
