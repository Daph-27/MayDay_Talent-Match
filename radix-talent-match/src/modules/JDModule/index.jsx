// Public contract: the module exports ONLY this default component.
// The Dashboard and Routes import from here — never from placeholder.jsx
// or internal files directly. Swap the implementation below when ready.
import JDModulePlaceholder from './placeholder';

export default function JDModule(props) {
  return <JDModulePlaceholder {...props} />;
}
