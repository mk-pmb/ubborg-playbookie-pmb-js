// -*- coding: utf-8, tab-width: 2 -*-

import debPkg from './debPkg.mjs';
import noopRes from './noop.mjs';


async function translate(ctx) {
  const { popProp } = ctx;
  popProp('param');
  const steps = [
    ...debPkg.undefer(popProp.mustBe),
  ];
  if (steps.length) { return steps; }
  return noopRes(ctx);
}

export default translate;
