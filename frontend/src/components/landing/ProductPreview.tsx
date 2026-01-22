import Image from "next/image";

export default function ProductPreview() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Run Secure Exams
          </h2>
          <p className="text-xl text-gray-600">
            From creation to evaluation, all in one seamless platform
          </p>
        </div>

        {/* Stacked Screenshots with Depth */}
        <div className="relative space-y-8">
          {/* Screenshot 1 */}
          <div
            className="relative mx-auto max-w-4xl transform transition-transform hover:scale-105"
            style={{ perspective: "1000px" }}
          >
            <div className="rounded-xl bg-white p-3 shadow-2xl">
              <Image
                src="/images/exam-creation.png"
                alt="Exam Creation Interface"
                width={900}
                height={600}
                className="rounded-lg"
              />
            </div>
          </div>

          {/* Screenshot 2 */}
          <div
            className="relative mx-auto max-w-4xl transform transition-transform hover:scale-105"
            style={{ perspective: "1000px" }}
          >
            <div className="rounded-xl bg-white p-3 shadow-2xl">
              <Image
                src="/images/exam-taking.png"
                alt="Exam Taking Interface"
                width={900}
                height={600}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
