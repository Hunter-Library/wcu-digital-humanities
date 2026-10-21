'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { tools } from '@/project-data/tools';
import { CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { forwardRef } from 'react';
import Button from './button';

const ToolInfoSection = forwardRef(function ToolInfoSection(props, ref) {
  const { features, tipBlurb, title, infoSections, linkTitle, linkHref } = props;

  return (
    <section
      ref={ref}
      className="hidden md:grid md:grid-cols-2 md:place-content-start md:snap-start md:shrink-0 md:basis-full md:mx-[1vw]"
    >
      <div className="md:flex place-items-center col-1 row-1 w-fit h-fit px-6 py-3 mb-3 rounded-full text-sm font-bold bg-[#DBF0F4] text-[#2C1B39]">
        <Sparkles size={16} />
        {tipBlurb}
      </div>

      <h2 className="col-1 row-2 mb-3 text-4xl md:text-5xl font-black text-[#2C1B39]">{title}</h2>

      <div className="col-1 row-3 h-fit">
        {infoSections.map((infoSection, idx) => (
          <p key={idx} className="text-base text-[#2C1B39]/80 leading-relaxed mb-4">
            {infoSection}
          </p>
        ))}
      </div>

      <Card className="col-2 row-span-3 mb-3 h-max bg-gradient-to-br from-[#DBF0F4] to-[#E5E6BD] border-0 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-black text-[#2C1B39]">Platform Features</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col space-y-3 items-start content-between">
            {features.map((feature, idx) => (
              <li key={idx} className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#26B6A2] flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={16} color="white" />
                </div>
                <span className="text-sm text-[#2C1B39]/90 leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Button
        size="lg"
        variant="outline"
        className="row-4 col-span-2 mb-3 justify-self-center border-[#0d5850] text-[#0d5850] hover:bg-[#0d5850] hover:text-white rounded-full text-base font-bold"
        asChild
      >
        <a href={linkHref} rel="noopener noreferrer" className="mt-4">
          {linkTitle}
          <ExternalLink className="ml-2" />
        </a>
      </Button>
    </section>
  );
});

function ToolCarouselSections({ sectionsRef, containerRef }) {
  return (
    <div className="flex overflow-hidden snap-x flex-row flex-nowrap" ref={containerRef}>
      {tools.map((item, idx) => (
        <ToolInfoSection
          key={idx}
          ref={node => {
            sectionsRef.current[idx] = node;
          }}
          tipBlurb={item.tipBlurb}
          title={item.title}
          linkTitle={item.linkTitle}
          linkHref={item.linkHref}
          features={item.features}
          infoSections={item.infoSections}
        />
      ))}
    </div>
  );
}

export default ToolCarouselSections;
