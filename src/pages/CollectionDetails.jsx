import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import CatalogView from '../components/CatalogView';
import { COLLECTIONS } from '../data/collections';

export default function CollectionDetails() {
  const { slug } = useParams();
  const collection = COLLECTIONS.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-heading text-3xl font-bold">Collection Not Found</h1>
        <Link
          to="/collections"
          className="inline-block mt-6 bg-[#080808] text-white px-6 py-3 rounded text-sm"
        >
          Back to Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs
        items={[
          { label: 'Collections', to: '/collections' },
          { label: collection.name },
        ]}
      />

      <div className="bg-[#080808] text-[#F7F7F5] rounded-2xl p-8 sm:p-12 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold">
            DAWRAN Series
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold mt-2">
            {collection.name}
          </h1>
          <p className="text-sm sm:text-base text-[#C9C9C9] mt-3 leading-relaxed">
            {collection.description}
          </p>
        </div>
        <img
          src={collection.image}
          alt={collection.name}
          className="w-36 sm:w-44 h-auto object-contain"
        />
      </div>

      <CatalogView lockedCollection={collection.slug} />
    </div>
  );
}
