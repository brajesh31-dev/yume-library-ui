# Shelf Index: working usage tutorial

Search invented titles and authors, filter and sort static sample spines.

Fixed invented book array filtered by literal case-insensitive search and exact genre; sort changes order without mutating source. Favorite flags stay local and reset restores filters.

Enter aria moss into search, observe two of six fictional titles. Reset filters restores six.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#search` with value `aria moss`.

Expected `#count` = **2 / 6 BOOKS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Original invented catalog only, never actual reading history or protected text.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
