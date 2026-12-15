# Fastest Nested JSON Flattener to Dotted CSV

![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/Dimah28/makefun-nested-json-flattener-20261215/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/Dimah28/makefun-nested-json-flattener-20261215/reward.svg)

Entry for the make.fun bounty "Fastest Nested JSON Flattener to Dotted CSV".

`node main.ts` reads the JSON array of objects from `/input/<id>.in`,
flattens nested plain objects into dotted column names, keeps arrays as
compact JSON strings, sorts columns with JavaScript's default string
order, and writes the CSV table (LF line ends, quotes only where needed)
to `/output/<id>.out`.

Speed: columns are discovered once into an index map and each row keeps a
flat `[columnIndex, cell, ...]` list, so writing a row is integer
placement into a pre-sized line rather than repeated string-key lookups.
