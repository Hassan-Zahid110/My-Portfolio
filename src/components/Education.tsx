import { File, Folder, Tree } from './ui/file-tree';
import { Highlighter } from './ui/highlighter';

export default function Education() {
  return (
    <section id="education" className="w-full bg-white text-black pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="inline-block mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-pixel">
              <Highlighter action="underline" color="#FFD700">
                Qualifications
              </Highlighter>
            </h2>
          </div>

          <div className="relative flex max-w-xl mx-auto flex-col items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-background p-5 text-left shadow-sm">
            <Tree
              className="w-full bg-background overflow-hidden rounded-md"
              initialExpandedItems={[
                'Education',
                'FAST',
                'Experience',
                'Qonkar',
                'Certifications',
                'Google',
                '10Pearls',
              ]}
            >
              <Folder element="My Education" value="Education">
                <Folder element="FAST — NUCES, Islamabad" value="FAST">
                  <File value="FAST-BSSE">
                    <p>B.S. in Software Engineering (2024 – Present · 5th Semester)</p>
                  </File>
                  <File value="FAST-SES">
                    <p>Head Media — Software Engineering Society (SES)</p>
                  </File>
                  <File value="FAST-FGC">
                    <p>Secretary Media — FAST Gaming Club (FGC)</p>
                  </File>
                  <File value="FAST-NASCON">
                    <p>Officer Logistics — NASCON 2026</p>
                  </File>
                </Folder>
              </Folder>

              <Folder element="Experience" value="Experience">
                <Folder element="Qonkar Technologies" value="Qonkar">
                  <File value="Qonkar-Intern">
                    <p>Junior Software Engineering Intern (July 2025 – August 2025)</p>
                  </File>
                  <File value="Qonkar-Work">
                    <p>HTML, CSS &amp; JavaScript — Contributed to real-world web projects</p>
                  </File>
                </Folder>
              </Folder>

              <Folder element="My Certifications" value="Certifications">
                <Folder element="Google" value="Google">
                  <File value="Google-Prompting">
                    <p>Prompting Essentials</p>
                  </File>
                </Folder>
                <Folder element="10Pearls" value="10Pearls">
                  <File value="10Pearls-PM">
                    <p>RoadMap to Project Management</p>
                  </File>
                </Folder>
              </Folder>

              <Folder element="Volunteering &amp; Languages" value="Community">
                <File value="Vol-1">
                  <p>Student Volunteer @PathFinders International · Guest of Honor @DataFest 2025</p>
                </File>
                <File value="Vol-2">
                  <p>Logistics Volunteer @NASCON · Event Organiser @IEEE</p>
                </File>
                <File value="Languages">
                  <p>Languages: English, Urdu, Sindhi</p>
                </File>
              </Folder>
            </Tree>
          </div>
        </div>
      </div>
    </section>
  );
}
