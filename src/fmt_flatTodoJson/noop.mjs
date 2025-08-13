// -*- coding: utf-8, tab-width: 2 -*-

function noopRes(ctx) {
  ctx.popProp = false; // eslint-disable-line no-param-reassign
  // return { meta: 'noop' };
  /* Noop would be the most straight-forward representation.
    However, some log condensers may trip when they cannot find any
    result data. One easy way to provide a dummy result is:
  */
  return { debug: { msg: '' } };
}

export default noopRes;
