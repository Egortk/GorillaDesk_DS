// React 19 has useSyncExternalStore built in. The CommonJS shim React Aria imports would call require('react'),
// which an ES module loaded from a page cannot do, so the kit build points the shim here.
export { useSyncExternalStore } from 'react';
