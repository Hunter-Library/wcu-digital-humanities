'use client';

import AccordionMenu from '@/components/ui/accordion-menu';
import CarouselMenu from '@/components/ui/CarouselMenuUI';

import { tools } from '@/project-data/tools';

function ToolsMenu() {
  return (
    <div>
      <CarouselMenu tools={tools} />

      <div>
        {tools.map((item, idx) => (
          <AccordionMenu
            key={idx}
            toolName={item.toolName}
            tipBlurb={item.tipBlurb}
            title={item.title}
            linkTitle={item.linkTitle}
            linkHref={item.linkHref}
            features={item.features}
            infoSections={item.infoSections}
          />
        ))}
      </div>
    </div>
  );
}

export default ToolsMenu;
