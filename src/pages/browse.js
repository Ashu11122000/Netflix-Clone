import React from 'react';
import { BrowseContainer } from '../containers/browse';
import useContent from '../hooks/use-content'; // make sure the path is correct
import selectionFilter from '../utils/selection-filter';

export default function Browse() {
    // Fetch content from API
    const { films } = useContent('films');
    const { series } = useContent('series');

    // Format it for UI rendering
    const slides = selectionFilter({ series, films });

    // Render
    return <BrowseContainer slides={slides} />;
}
