import { Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PageHero from "../components/common/PageHero";
import { policies, policyByPath } from "@/lib/policies";

// Shows [[...]] as a highlighted note, so missing details are easy to spot
function Text({ value }: { value: string }) {
  const parts = value.split(/\[\[(.+?)\]\]/g);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark
            key={index}
            className="border border-dashed border-clay/60 bg-sand/70 px-1 py-0.5 text-ink"
          >
            To fill: {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        )
      )}
    </>
  );
}

// One page for Terms, Privacy, Refund and Shipping, chosen by the address
export default function Policy() {
  const { pathname } = useLocation();
  const policy = policyByPath.get(pathname.replace(/\/+$/, "")) ?? policies[0];

  return (
    <MainLayout>
      <PageHero
        eyebrow={policy.eyebrow}
        title={policy.title}
        description={policy.summary}
        breadcrumb={policy.title}
      />

      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-[220px_1fr]">
          {/* Other policies */}
          <nav aria-label="Policies" className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-clay">Policies</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 lg:flex-col">
              {policies.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    aria-current={item.path === policy.path ? "page" : undefined}
                    className="link-draw text-sm text-neutral-500 transition-colors hover:text-ink aria-[current=page]:text-ink"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <article className="max-w-3xl">
            {policy.sections.map((section) => (
              <section key={section.heading} className="border-t border-ink/10 py-7 first:border-t-0 first:pt-0">
                <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((text) => (
                  <p key={text} className="mt-3 leading-7 text-neutral-600">
                    <Text value={text} />
                  </p>
                ))}
                {section.points && (
                  <ul className="mt-3 space-y-2.5">
                    {section.points.map((text) => (
                      <li key={text} className="flex gap-3 leading-7 text-neutral-600">
                        <span aria-hidden="true" className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                        <span>
                          <Text value={text} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </MainLayout>
  );
}
