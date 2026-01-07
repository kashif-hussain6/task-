import Container from '@/components/Container'

export default function StyleGuide() {
  return (
    <main className="min-h-screen bg-white">
      <Container>
        {/* Main Title */}
        <div className="text-center py-12 sm:py-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6">
            Style guide
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Design systems are a collection of reusable components, guided by clear standards, that can be assembled together to build any number of applications. Design systems are not just a trend, they are a necessity.
          </p>
        </div>

        {/* Colors Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Colors</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of colors used in the design system. You can use these colors to create your own designs.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'Black', color: 'bg-black' },
              { name: 'Dark Grey', color: 'bg-gray-800' },
              { name: 'Grey', color: 'bg-gray-500' },
              { name: 'Light Grey', color: 'bg-gray-300' },
              { name: 'White Grey', color: 'bg-gray-100' },
              { name: 'White', color: 'bg-white border border-gray-200' },
            ].map((swatch) => (
              <div key={swatch.name} className="text-center">
                <div className={`w-full h-24 ${swatch.color} rounded-lg mb-2`}></div>
                <p className="text-sm text-gray-700">{swatch.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Buttons Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Buttons</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of buttons used in the design system. You can use these buttons to create your own designs.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
              Primary Button
            </button>
            <button className="bg-transparent border-2 border-black text-black px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
              Secondary Button
            </button>
            <button className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
              Primary Button
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button className="bg-transparent border-2 border-black text-black px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors flex items-center gap-2">
              Secondary Button
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* HTML Headings Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">HTML Headings</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of HTML headings used in the design system. You can use these headings to create your own designs.
          </p>
          <div className="space-y-6">
            {[1, 2, 3, 4, 5, 6].map((level) => (
              <div key={level} className="flex items-start gap-4">
                <button className="px-3 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                  Code
                </button>
                <div>
                  <code className="text-sm text-gray-600 block mb-2">
                    {`<h${level}>Heading - H${level}</h${level}>`}
                  </code>
                  {level === 1 && <h1 className="text-5xl font-bold text-black">Heading - H1</h1>}
                  {level === 2 && <h2 className="text-4xl font-bold text-black">Heading - H2</h2>}
                  {level === 3 && <h3 className="text-3xl font-bold text-black">Heading - H3</h3>}
                  {level === 4 && <h4 className="text-2xl font-bold text-black">Heading - H4</h4>}
                  {level === 5 && <h5 className="text-xl font-bold text-black">Heading - H5</h5>}
                  {level === 6 && <h6 className="text-lg font-bold text-black">Heading - H6</h6>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Heading Display Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Heading Display</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of heading displays used in the design system. You can use these headings to create your own designs.
          </p>
          <div className="space-y-6">
            {[1, 2, 3, 4, 5, 6].map((level) => (
              <div key={level} className="flex items-start gap-4">
                <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                  Code
                </button>
                <div>
                  {level === 1 && <h1 className="text-5xl font-bold text-black">Heading H1</h1>}
                  {level === 2 && <h2 className="text-4xl font-bold text-black">Heading H2</h2>}
                  {level === 3 && <h3 className="text-3xl font-bold text-black">Heading H3</h3>}
                  {level === 4 && <h4 className="text-2xl font-bold text-black">Heading H4</h4>}
                  {level === 5 && <h5 className="text-xl font-bold text-black">Heading H5</h5>}
                  {level === 6 && <h6 className="text-lg font-bold text-black">Heading H6</h6>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Paragraphs Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Paragraphs</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of paragraphs used in the design system. You can use these paragraphs to create your own designs.
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-xl text-gray-700 leading-relaxed">
                This is a lead paragraph. It has a larger font size and is used to introduce important content.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700 leading-relaxed">
                This is a standard paragraph. It contains regular body text and is used for most content on the page.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-700">
                This is a blockquote. It is used to highlight important quotes or testimonials.
              </blockquote>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-800">
                &lt;p&gt;This is a paragraph.&lt;/p&gt;
              </code>
            </div>
          </div>
        </section>

        {/* Inline Text Elements Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Inline Text Elements</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of inline text elements used in the design system. You can use these elements to create your own designs.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700">
                You can use the <mark className="bg-yellow-200">mark</mark> tag to highlight text.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700">
                You can use the <del>del</del> tag to delete text.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700">
                You can use the <s>s</s> tag to strike through text.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700">
                You can use the <ins className="underline">ins</ins> tag to insert text.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700">
                You can use the <u>u</u> tag to underline text.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700">
                You can use the <small>small</small> tag to make text smaller.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700">
                You can use the <strong>strong</strong> tag to make text bold.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <p className="text-base text-gray-700">
                You can use the <em>em</em> tag to make text italic.
              </p>
            </div>
          </div>
        </section>

        {/* Lists Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Lists</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of lists used in the design system. You can use these lists to create your own designs.
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>List item 1</li>
                <li>List item 2</li>
                <li>List item 3</li>
              </ul>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>List item 1</li>
                <li>List item 2</li>
                <li>List item 3</li>
              </ol>
            </div>
            <div className="flex items-start gap-4">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <dl className="space-y-2 text-gray-700">
                <div>
                  <dt className="font-semibold">Description term 1</dt>
                  <dd>Description description 1</dd>
                </div>
                <div>
                  <dt className="font-semibold">Description term 2</dt>
                  <dd>Description description 2</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Body Text Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Body Text</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of body text used in the design system. You can use this text to create your own designs.
          </p>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-black">This is a rich text heading</h3>
            <p className="text-base text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>List item 1</li>
              <li>List item 2</li>
              <li>List item 3</li>
            </ul>
          </div>
        </section>

        {/* Images Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Images</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of images used in the design system. You can use these images to create your own designs.
          </p>
          <div className="relative w-full h-64 lg:h-96 rounded-lg overflow-hidden bg-gray-200 mb-2">
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              Image placeholder
            </div>
          </div>
          <p className="text-sm text-gray-500 italic">Image caption</p>
        </section>

        {/* Alerts Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Alerts</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of alerts used in the design system. You can use these alerts to create your own designs.
          </p>
          <div className="bg-gray-800 text-white px-6 py-4 rounded-lg">
            This is an alert message. You can use this alert to display important information to the user.
          </div>
        </section>

        {/* Forms Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Forms</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of forms used in the design system. You can use these forms to create your own designs.
          </p>
          <div className="space-y-6 max-w-md">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Input</label>
              <input
                type="text"
                placeholder="Enter your text here"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Textarea</label>
              <textarea
                placeholder="Enter your text here"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black">
                <option>Select an option</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="checkbox" className="w-4 h-4" />
              <label htmlFor="checkbox" className="text-sm text-gray-700">Check me</label>
            </div>
            <div className="flex items-center gap-2">
              <input type="radio" id="radio" name="radio" className="w-4 h-4" />
              <label htmlFor="radio" className="text-sm text-gray-700">Radio me</label>
            </div>
            <button className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
              Submit
            </button>
          </div>
        </section>

        {/* Tables Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Tables</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of tables used in the design system. You can use these tables to create your own designs.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Header 1</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Header 2</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Header 3</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((row) => (
                  <tr key={row} className="border-b border-gray-200">
                    <td className="py-3 px-4 text-gray-700">Row {row}, Cell 1</td>
                    <td className="py-3 px-4 text-gray-700">Row {row}, Cell 2</td>
                    <td className="py-3 px-4 text-gray-700">Row {row}, Cell 3</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Badges Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Badges</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of badges used in the design system. You can use these badges to create your own designs.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Badge', color: 'bg-blue-500 text-white' },
              { label: 'Badge Primary', color: 'bg-black text-white' },
              { label: 'Badge Secondary', color: 'bg-gray-500 text-white' },
              { label: 'Badge Success', color: 'bg-green-500 text-white' },
              { label: 'Badge Danger', color: 'bg-red-500 text-white' },
              { label: 'Badge Warning', color: 'bg-yellow-500 text-white' },
              { label: 'Badge Info', color: 'bg-blue-400 text-white' },
              { label: 'Badge Light', color: 'bg-gray-200 text-gray-800' },
              { label: 'Badge Dark', color: 'bg-gray-800 text-white' },
            ].map((badge, index) => (
              <div key={index} className="flex items-center gap-2">
                <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                  Code
                </button>
                <span className={`px-3 py-1 rounded text-sm font-medium ${badge.color}`}>
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Modals Section */}
        <section className="py-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-black mb-4">Modals</h2>
          <p className="text-gray-700 mb-8">
            This is a collection of modals used in the design system. You can use these modals to create your own designs.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <button className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                Open Modal
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                Code
              </button>
              <button className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                Open Large Modal
              </button>
            </div>
          </div>
        </section>
      </Container>
    </main>
  )
}

