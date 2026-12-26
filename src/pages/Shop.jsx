import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import CatalogView from '../components/CatalogView';
import WatchesHeroSlider from '../components/WatchesHeroSlider';

export default function Shop() {
  return (
    <div>
      <WatchesHeroSlider />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs items={[{ label: 'Watches' }]} />
        <CatalogView />
      </div>
    </div>
  );
}
