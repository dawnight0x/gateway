const {  createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, vModelText: _vModelText, withDirectives: _withDirectives, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, withModifiers: _withModifiers, renderList: _renderList, Fragment: _Fragment, normalizeClass: _normalizeClass, createTextVNode: _createTextVNode, vShow: _vShow, vModelSelect: _vModelSelect, vModelCheckbox: _vModelCheckbox, withKeys: _withKeys, normalizeStyle: _normalizeStyle, createStaticVNode: _createStaticVNode  } = Vue;
const _hoisted_1 = {
  key: 0,
  class: "auth-overlay"
}
const _hoisted_2 = { class: "auth-dialog-head" }
const _hoisted_3 = ["placeholder"]
const _hoisted_4 = {
  key: 0,
  class: "form-error",
  role: "alert"
}
const _hoisted_5 = ["disabled"]
const _hoisted_6 = {
  class: "notice-stack",
  "aria-live": "polite"
}
const _hoisted_7 = ["aria-label", "onClick"]
const _hoisted_8 = { class: "sidebar" }
const _hoisted_9 = { class: "brand" }
const _hoisted_10 = { class: "nav" }
const _hoisted_11 = ["href", "onClick"]
const _hoisted_12 = {
  class: "nav-icon",
  "aria-hidden": "true"
}
const _hoisted_13 = { class: "side-status" }
const _hoisted_14 = { class: "shell" }
const _hoisted_15 = { class: "topbar" }
const _hoisted_16 = { class: "headline" }
const _hoisted_17 = { class: "top-actions" }
const _hoisted_18 = ["aria-label"]
const _hoisted_19 = ["disabled"]
const _hoisted_20 = {
  key: 0,
  class: "refresh-error",
  role: "alert"
}
const _hoisted_21 = { class: "section" }
const _hoisted_22 = { class: "hero-panel" }
const _hoisted_23 = { class: "eyebrow" }
const _hoisted_24 = { class: "protocol-strip" }
const _hoisted_25 = { class: "metric-grid" }
const _hoisted_26 = {
  key: 0,
  class: "setup-progress"
}
const _hoisted_27 = { class: "eyebrow" }
const _hoisted_28 = { class: "setup-progress-steps" }
const _hoisted_29 = ["disabled", "onClick"]
const _hoisted_30 = { class: "split" }
const _hoisted_31 = { class: "panel" }
const _hoisted_32 = { class: "panel-title" }
const _hoisted_33 = { class: "panel-actions" }
const _hoisted_34 = { class: "compact-list" }
const _hoisted_35 = {
  key: 0,
  class: "empty-state"
}
const _hoisted_36 = { class: "panel" }
const _hoisted_37 = { class: "panel-title traffic-heading" }
const _hoisted_38 = { class: "log-list traffic-list" }
const _hoisted_39 = { class: "sr-only" }
const _hoisted_40 = { class: "traffic-primary" }
const _hoisted_41 = { class: "traffic-status" }
const _hoisted_42 = { class: "traffic-protocol" }
const _hoisted_43 = { class: "traffic-latency" }
const _hoisted_44 = ["datetime"]
const _hoisted_45 = { class: "traffic-secondary" }
const _hoisted_46 = {
  key: 0,
  class: "traffic-provider"
}
const _hoisted_47 = {
  key: 1,
  class: "traffic-provider"
}
const _hoisted_48 = {
  key: 2,
  class: "traffic-provider"
}
const _hoisted_49 = {
  key: 3,
  class: "traffic-error"
}
const _hoisted_50 = {
  key: 0,
  class: "empty-state compact-empty"
}
const _hoisted_51 = { class: "section" }
const _hoisted_52 = { class: "panel" }
const _hoisted_53 = { class: "panel-title section-actions" }
const _hoisted_54 = { class: "panel-actions" }
const _hoisted_55 = ["disabled"]
const _hoisted_56 = ["disabled"]
const _hoisted_57 = {
  key: 0,
  class: "bulk-test-summary",
  role: "status"
}
const _hoisted_58 = { class: "provider-summary-grid" }
const _hoisted_59 = { class: "summary-card" }
const _hoisted_60 = { class: "summary-card" }
const _hoisted_61 = { class: "summary-card" }
const _hoisted_62 = { class: "form-intro" }
const _hoisted_63 = {
  key: 0,
  class: "form-error"
}
const _hoisted_64 = { class: "form-field" }
const _hoisted_65 = ["disabled", "placeholder"]
const _hoisted_66 = { class: "form-field" }
const _hoisted_67 = ["placeholder"]
const _hoisted_68 = { class: "form-field" }
const _hoisted_69 = ["value"]
const _hoisted_70 = { class: "form-field" }
const _hoisted_71 = ["placeholder"]
const _hoisted_72 = { class: "form-field" }
const _hoisted_73 = ["placeholder"]
const _hoisted_74 = { class: "form-field" }
const _hoisted_75 = ["placeholder"]
const _hoisted_76 = { class: "model-select-field form-field" }
const _hoisted_77 = { value: "" }
const _hoisted_78 = ["value"]
const _hoisted_79 = { class: "form-section" }
const _hoisted_80 = {
  key: 1,
  class: "form-field"
}
const _hoisted_81 = ["placeholder"]
const _hoisted_82 = {
  key: 2,
  class: "form-field"
}
const _hoisted_83 = ["placeholder"]
const _hoisted_84 = {
  key: 3,
  class: "form-field"
}
const _hoisted_85 = ["placeholder"]
const _hoisted_86 = { class: "advanced-field" }
const _hoisted_87 = ["placeholder"]
const _hoisted_88 = { class: "quick-fill" }
const _hoisted_89 = { class: "form-actions" }
const _hoisted_90 = ["disabled"]
const _hoisted_91 = { class: "provider-board" }
const _hoisted_92 = { class: "provider-card-main" }
const _hoisted_93 = { class: "provider-title-row" }
const _hoisted_94 = { class: "pill" }
const _hoisted_95 = { class: "provider-endpoint" }
const _hoisted_96 = { class: "provider-actions" }
const _hoisted_97 = ["onClick"]
const _hoisted_98 = ["onClick"]
const _hoisted_99 = ["onClick"]
const _hoisted_100 = ["onClick"]
const _hoisted_101 = { class: "inline-form-heading" }
const _hoisted_102 = {
  key: 0,
  class: "form-error"
}
const _hoisted_103 = { class: "form-field" }
const _hoisted_104 = ["placeholder"]
const _hoisted_105 = { class: "form-field" }
const _hoisted_106 = ["placeholder"]
const _hoisted_107 = { class: "form-field" }
const _hoisted_108 = ["value"]
const _hoisted_109 = { class: "form-field" }
const _hoisted_110 = ["placeholder"]
const _hoisted_111 = { class: "form-field" }
const _hoisted_112 = ["placeholder"]
const _hoisted_113 = { class: "form-field" }
const _hoisted_114 = ["placeholder"]
const _hoisted_115 = { class: "model-select-field form-field" }
const _hoisted_116 = { value: "" }
const _hoisted_117 = ["value"]
const _hoisted_118 = { class: "advanced-field" }
const _hoisted_119 = ["placeholder"]
const _hoisted_120 = { class: "quick-fill" }
const _hoisted_121 = { class: "form-actions" }
const _hoisted_122 = ["disabled"]
const _hoisted_123 = { class: "provider-meta-grid" }
const _hoisted_124 = { class: "inline-form-heading" }
const _hoisted_125 = {
  key: 0,
  class: "form-error"
}
const _hoisted_126 = { class: "form-field" }
const _hoisted_127 = ["value"]
const _hoisted_128 = { class: "form-field" }
const _hoisted_129 = ["placeholder"]
const _hoisted_130 = { class: "form-field" }
const _hoisted_131 = ["placeholder"]
const _hoisted_132 = { class: "form-field" }
const _hoisted_133 = ["placeholder"]
const _hoisted_134 = { class: "model-select-field form-field" }
const _hoisted_135 = { value: "" }
const _hoisted_136 = ["value"]
const _hoisted_137 = { class: "check" }
const _hoisted_138 = { class: "form-actions" }
const _hoisted_139 = ["disabled"]
const _hoisted_140 = {
  key: 2,
  class: "key-stack"
}
const _hoisted_141 = { class: "key-card-main" }
const _hoisted_142 = { class: "key-title-row" }
const _hoisted_143 = { class: "key-name" }
const _hoisted_144 = { class: "pill" }
const _hoisted_145 = {
  key: 0,
  class: "pill ok"
}
const _hoisted_146 = { class: "key-hint" }
const _hoisted_147 = { class: "inline-form-heading" }
const _hoisted_148 = ["title"]
const _hoisted_149 = {
  key: 0,
  class: "form-error"
}
const _hoisted_150 = { class: "form-field" }
const _hoisted_151 = ["value"]
const _hoisted_152 = { class: "form-field" }
const _hoisted_153 = ["placeholder"]
const _hoisted_154 = { class: "form-field" }
const _hoisted_155 = ["placeholder"]
const _hoisted_156 = { class: "form-field" }
const _hoisted_157 = ["placeholder"]
const _hoisted_158 = { class: "model-select-field form-field" }
const _hoisted_159 = { value: "" }
const _hoisted_160 = ["value"]
const _hoisted_161 = { class: "check" }
const _hoisted_162 = { class: "model-inventory key-model-management" }
const _hoisted_163 = { class: "model-inventory-head" }
const _hoisted_164 = { class: "model-inventory-title" }
const _hoisted_165 = { class: "pill" }
const _hoisted_166 = { key: 0 }
const _hoisted_167 = { key: 1 }
const _hoisted_168 = ["disabled", "onClick"]
const _hoisted_169 = {
  key: 0,
  class: "model-chip-list"
}
const _hoisted_170 = {
  key: 0,
  class: "model-chip-more"
}
const _hoisted_171 = {
  key: 1,
  class: "test-error"
}
const _hoisted_172 = { key: 2 }
const _hoisted_173 = {
  key: 3,
  class: "model-policy"
}
const _hoisted_174 = { class: "model-policy-head" }
const _hoisted_175 = { class: "check model-policy-toggle" }
const _hoisted_176 = ["checked", "onChange"]
const _hoisted_177 = { class: "model-policy-picker" }
const _hoisted_178 = { class: "model-policy-picker-label" }
const _hoisted_179 = { class: "model-policy-picker-panel" }
const _hoisted_180 = { class: "model-policy-toolbar" }
const _hoisted_181 = ["value", "placeholder", "onInput"]
const _hoisted_182 = ["onClick"]
const _hoisted_183 = ["onClick"]
const _hoisted_184 = ["onClick"]
const _hoisted_185 = { class: "model-policy-list" }
const _hoisted_186 = ["checked", "onChange"]
const _hoisted_187 = {
  key: 0,
  class: "model-policy-empty"
}
const _hoisted_188 = {
  key: 0,
  class: "test-error"
}
const _hoisted_189 = { class: "model-policy-actions" }
const _hoisted_190 = ["disabled", "onClick"]
const _hoisted_191 = { class: "form-actions" }
const _hoisted_192 = ["disabled"]
const _hoisted_193 = { class: "key-test-row" }
const _hoisted_194 = ["onClick", "disabled"]
const _hoisted_195 = { key: 0 }
const _hoisted_196 = {
  key: 2,
  class: "test-error"
}
const _hoisted_197 = { class: "actions key-actions" }
const _hoisted_198 = ["onClick"]
const _hoisted_199 = ["onClick"]
const _hoisted_200 = ["onClick"]
const _hoisted_201 = ["onClick"]
const _hoisted_202 = ["onClick"]
const _hoisted_203 = {
  key: 3,
  class: "empty-state compact-empty provider-empty"
}
const _hoisted_204 = ["onClick"]
const _hoisted_205 = {
  key: 0,
  class: "empty-state compact-empty"
}
const _hoisted_206 = { class: "balance-header" }
const _hoisted_207 = ["disabled"]
const _hoisted_208 = {
  key: 2,
  class: "compact-list balance-result-list"
}
const _hoisted_209 = { class: "entity-label" }
const _hoisted_210 = ["title"]
const _hoisted_211 = { class: "table-wrap balance-table-wrap" }
const _hoisted_212 = { class: "entity-label" }
const _hoisted_213 = ["title"]
const _hoisted_214 = { class: "entity-label" }
const _hoisted_215 = ["title"]
const _hoisted_216 = { key: 0 }
const _hoisted_217 = { colspan: "6" }
const _hoisted_218 = { class: "empty-state compact-empty" }
const _hoisted_219 = { class: "section" }
const _hoisted_220 = { class: "panel model-routing-panel" }
const _hoisted_221 = { class: "panel-title section-actions model-routing-heading" }
const _hoisted_222 = { class: "model-route-editor-head" }
const _hoisted_223 = { class: "check" }
const _hoisted_224 = {
  key: 0,
  class: "form-error"
}
const _hoisted_225 = { class: "model-route-identity" }
const _hoisted_226 = ["disabled"]
const _hoisted_227 = { class: "route-model-list" }
const _hoisted_228 = { class: "route-model-main" }
const _hoisted_229 = { class: "route-order" }
const _hoisted_230 = ["onUpdate:modelValue"]
const _hoisted_231 = { class: "priority-field" }
const _hoisted_232 = ["onUpdate:modelValue"]
const _hoisted_233 = { class: "check" }
const _hoisted_234 = ["onUpdate:modelValue"]
const _hoisted_235 = ["aria-label", "title", "onClick"]
const _hoisted_236 = { class: "route-target-list" }
const _hoisted_237 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_238 = {
  value: "",
  disabled: ""
}
const _hoisted_239 = ["value", "disabled"]
const _hoisted_240 = ["onUpdate:modelValue", "list", "aria-label", "placeholder"]
const _hoisted_241 = ["id"]
const _hoisted_242 = ["value"]
const _hoisted_243 = { class: "check" }
const _hoisted_244 = ["onUpdate:modelValue"]
const _hoisted_245 = ["aria-label", "title", "onClick"]
const _hoisted_246 = ["onClick"]
const _hoisted_247 = { class: "form-actions model-route-actions" }
const _hoisted_248 = ["disabled"]
const _hoisted_249 = {
  key: 1,
  class: "model-route-list"
}
const _hoisted_250 = { class: "model-route-summary" }
const _hoisted_251 = { class: "provider-title-row" }
const _hoisted_252 = { class: "provider-actions" }
const _hoisted_253 = ["onClick"]
const _hoisted_254 = ["onClick"]
const _hoisted_255 = ["onClick"]
const _hoisted_256 = { class: "route-ladder" }
const _hoisted_257 = { class: "route-order" }
const _hoisted_258 = { class: "route-ladder-model" }
const _hoisted_259 = { class: "route-target-chips" }
const _hoisted_260 = { key: 0 }
const _hoisted_261 = { key: 1 }
const _hoisted_262 = ["title", "onClick"]
const _hoisted_263 = {
  key: 2,
  class: "empty-state compact-empty"
}
const _hoisted_264 = { class: "section" }
const _hoisted_265 = { class: "panel" }
const _hoisted_266 = { class: "flow-hint" }
const _hoisted_267 = ["placeholder"]
const _hoisted_268 = { class: "form-actions" }
const _hoisted_269 = ["disabled"]
const _hoisted_270 = {
  key: 0,
  class: "flow-hint"
}
const _hoisted_271 = { class: "key-hint" }
const _hoisted_272 = { class: "flow-hint" }
const _hoisted_273 = {
  key: 1,
  class: "empty-state compact-empty"
}
const _hoisted_274 = {
  key: 2,
  class: "table-wrap"
}
const _hoisted_275 = { class: "key-hint" }
const _hoisted_276 = { class: "actions" }
const _hoisted_277 = ["onClick"]
const _hoisted_278 = ["onClick"]
const _hoisted_279 = ["onClick"]
const _hoisted_280 = { class: "section" }
const _hoisted_281 = { class: "panel" }
const _hoisted_282 = { class: "routing-section" }
const _hoisted_283 = { class: "routing-section-heading" }
const _hoisted_284 = { class: "routing-fields" }
const _hoisted_285 = { class: "check" }
const _hoisted_286 = { class: "check" }
const _hoisted_287 = { class: "routing-advanced-toggle" }
const _hoisted_288 = ["aria-expanded"]
const _hoisted_289 = {
  key: 0,
  id: "routing-advanced",
  class: "routing-section routing-advanced-section"
}
const _hoisted_290 = { class: "routing-section-heading" }
const _hoisted_291 = { class: "routing-fields" }
const _hoisted_292 = { class: "routing-risk" }
const _hoisted_293 = { class: "check" }
const _hoisted_294 = { class: "check" }
const _hoisted_295 = { class: "form-actions" }
const _hoisted_296 = ["disabled"]
const _hoisted_297 = {
  key: 0,
  class: "form-success",
  role: "status"
}
const _hoisted_298 = { class: "panel-title maintenance-actions" }
const _hoisted_299 = { class: "panel-actions" }
const _hoisted_300 = ["disabled"]
const _hoisted_301 = {
  key: 1,
  class: "form-success",
  role: "status"
}
const _hoisted_302 = { class: "section" }
const _hoisted_303 = { class: "panel" }
const _hoisted_304 = { class: "panel-title section-actions" }
const _hoisted_305 = { class: "flow-hint" }
const _hoisted_306 = {
  key: 0,
  class: "setup-warning",
  role: "status"
}
const _hoisted_307 = { class: "snippet-grid" }
const _hoisted_308 = { class: "snippet-head" }
const _hoisted_309 = ["onClick"]
const _hoisted_310 = { class: "section" }
const _hoisted_311 = { class: "panel" }
const _hoisted_312 = { class: "log-toolbar" }
const _hoisted_313 = ["aria-label", "placeholder"]
const _hoisted_314 = ["aria-label"]
const _hoisted_315 = { value: "" }
const _hoisted_316 = ["aria-label"]
const _hoisted_317 = { value: "" }
const _hoisted_318 = ["value"]
const _hoisted_319 = ["aria-label", "placeholder"]
const _hoisted_320 = ["disabled"]
const _hoisted_321 = { class: "check log-auto-refresh" }
const _hoisted_322 = { class: "table-wrap" }
const _hoisted_323 = { class: "log-model-cell" }
const _hoisted_324 = { key: 0 }
const _hoisted_325 = { key: 1 }
const _hoisted_326 = {
  key: 2,
  class: "log-attempt-trace"
}
const _hoisted_327 = { key: 0 }
const _hoisted_328 = { class: "pagination" }
const _hoisted_329 = ["disabled"]
const _hoisted_330 = ["disabled"]
const _hoisted_331 = { class: "section" }
const _hoisted_332 = { class: "panel" }
const _hoisted_333 = { class: "log-toolbar" }
const _hoisted_334 = ["aria-label"]
const _hoisted_335 = { value: "today" }
const _hoisted_336 = { value: "yesterday" }
const _hoisted_337 = { value: "7d" }
const _hoisted_338 = { value: "30d" }
const _hoisted_339 = { value: "all" }
const _hoisted_340 = { value: "custom" }
const _hoisted_341 = ["aria-label"]
const _hoisted_342 = ["aria-label"]
const _hoisted_343 = ["aria-label"]
const _hoisted_344 = { value: "" }
const _hoisted_345 = ["value"]
const _hoisted_346 = ["aria-label"]
const _hoisted_347 = { value: "" }
const _hoisted_348 = ["value"]
const _hoisted_349 = ["disabled"]
const _hoisted_350 = { class: "usage-summary-grid" }
const _hoisted_351 = { class: "summary-card" }
const _hoisted_352 = { class: "summary-card" }
const _hoisted_353 = { class: "summary-card" }
const _hoisted_354 = { class: "summary-card" }
const _hoisted_355 = {
  key: 0,
  class: "usage-block"
}
const _hoisted_356 = ["aria-label"]
const _hoisted_357 = { class: "usage-token-legend" }
const _hoisted_358 = { class: "usage-block" }
const _hoisted_359 = {
  key: 0,
  class: "usage-bar-list"
}
const _hoisted_360 = { class: "usage-bar-model" }
const _hoisted_361 = { class: "usage-bar-track" }
const _hoisted_362 = { class: "usage-bar-meta" }
const _hoisted_363 = {
  key: 1,
  class: "empty-state compact-empty"
}
const _hoisted_364 = {
  key: 1,
  class: "usage-block"
}
const _hoisted_365 = { class: "usage-bar-list" }
const _hoisted_366 = { class: "usage-bar-day" }
const _hoisted_367 = { class: "usage-bar-track" }
const _hoisted_368 = { class: "usage-bar-meta" }
const _hoisted_369 = {
  key: 2,
  class: "usage-block"
}
const _hoisted_370 = { class: "table-wrap" }
const _hoisted_371 = { id: "confirm-dialog-title" }
const _hoisted_372 = { id: "confirm-dialog-message" }
const _hoisted_373 = { key: 0 }
const _hoisted_374 = ["placeholder"]
const _hoisted_375 = { class: "form-actions" }
const _hoisted_376 = ["disabled"]

window.gatewayRender = function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    (_ctx.authRequired)
      ? (_openBlock(), _createElementBlock("div", _hoisted_1, [
          _createElementVNode("form", {
            class: "auth-dialog",
            onSubmit: _cache[2] || (_cache[2] = _withModifiers((...args) => (_ctx.submitAdminLogin && _ctx.submitAdminLogin(...args)), ["prevent"]))
          }, [
            _createElementVNode("div", _hoisted_2, [
              _cache[122] || (_cache[122] = _createElementVNode("img", {
                class: "brand-mark",
                src: "/admin/assets/app-icon.svg",
                alt: ""
              }, null, -1 /* CACHED */)),
              _createElementVNode("button", {
                class: "ghost",
                type: "button",
                onClick: _cache[0] || (_cache[0] = $event => (_ctx.setLang(_ctx.lang === 'zh' ? 'en' : 'zh')))
              }, _toDisplayString(_ctx.lang === 'zh' ? 'English' : '中文'), 1 /* TEXT */)
            ]),
            _createElementVNode("div", null, [
              _cache[123] || (_cache[123] = _createElementVNode("p", { class: "eyebrow" }, "Local AI Gateway", -1 /* CACHED */)),
              _createElementVNode("h1", null, _toDisplayString(_ctx.t('auth.title')), 1 /* TEXT */),
              _createElementVNode("p", null, _toDisplayString(_ctx.t('auth.copy')), 1 /* TEXT */)
            ]),
            _createElementVNode("label", null, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('auth.tokenLabel')), 1 /* TEXT */),
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((_ctx.authForm.token) = $event)),
                type: "password",
                autocomplete: "current-password",
                autofocus: "",
                placeholder: _ctx.t('auth.tokenPlaceholder')
              }, null, 8 /* PROPS */, _hoisted_3), [
                [
                  _vModelText,
                  _ctx.authForm.token,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            (_ctx.authError)
              ? (_openBlock(), _createElementBlock("div", _hoisted_4, _toDisplayString(_ctx.authError), 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            _createElementVNode("button", {
              type: "submit",
              disabled: _ctx.authSubmitting
            }, _toDisplayString(_ctx.authSubmitting ? _ctx.t('auth.signingIn') : _ctx.t('auth.signIn')), 9 /* TEXT, PROPS */, _hoisted_5)
          ], 32 /* NEED_HYDRATION */)
        ]))
      : _createCommentVNode("v-if", true),
    _createElementVNode("div", _hoisted_6, [
      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.notices, (notice) => {
        return (_openBlock(), _createElementBlock("div", {
          key: notice.id,
          class: _normalizeClass(['notice', `is-${notice.type}`])
        }, [
          _createElementVNode("span", null, _toDisplayString(notice.message), 1 /* TEXT */),
          _createElementVNode("button", {
            type: "button",
            "aria-label": _ctx.t('action.close'),
            onClick: $event => (_ctx.dismissNotice(notice.id))
          }, "×", 8 /* PROPS */, _hoisted_7)
        ], 2 /* CLASS */))
      }), 128 /* KEYED_FRAGMENT */))
    ]),
    _createElementVNode("aside", _hoisted_8, [
      _createElementVNode("div", _hoisted_9, [
        _cache[125] || (_cache[125] = _createElementVNode("img", {
          class: "brand-mark",
          src: "/admin/assets/app-icon.svg",
          alt: ""
        }, null, -1 /* CACHED */)),
        _createElementVNode("div", null, [
          _cache[124] || (_cache[124] = _createElementVNode("strong", null, "Local AI Gateway", -1 /* CACHED */)),
          _createElementVNode("small", null, "localhost:" + _toDisplayString(_ctx.port), 1 /* TEXT */)
        ])
      ]),
      _createElementVNode("nav", _hoisted_10, [
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.navItems, (item) => {
          return (_openBlock(), _createElementBlock("a", {
            key: item.id,
            href: '#' + item.id,
            class: _normalizeClass({active: _ctx.activeSection === item.id}),
            onClick: _withModifiers($event => (_ctx.setActiveSection(item.id)), ["prevent"])
          }, [
            _createElementVNode("span", _hoisted_12, _toDisplayString(item.icon), 1 /* TEXT */),
            _createElementVNode("span", null, _toDisplayString(_ctx.t(item.label)), 1 /* TEXT */)
          ], 10 /* CLASS, PROPS */, _hoisted_11))
        }), 128 /* KEYED_FRAGMENT */))
      ]),
      _createElementVNode("div", _hoisted_13, [
        _createElementVNode("span", {
          class: _normalizeClass(["status-dot", _ctx.dashboard ? _ctx.serviceReadinessClass : 'muted'])
        }, null, 2 /* CLASS */),
        _createElementVNode("div", null, [
          _createElementVNode("strong", null, _toDisplayString(_ctx.dashboard ? _ctx.serviceReadinessLabel : '-'), 1 /* TEXT */),
          _createElementVNode("small", null, _toDisplayString(_ctx.dashboard ? _ctx.serviceReadinessReason : _ctx.t('service.reason.unknown')), 1 /* TEXT */)
        ])
      ])
    ]),
    _createElementVNode("main", _hoisted_14, [
      _createElementVNode("header", _hoisted_15, [
        _createElementVNode("div", _hoisted_16, [
          _createElementVNode("h1", null, _toDisplayString(_ctx.t(_ctx.currentTitle)), 1 /* TEXT */)
        ]),
        _createElementVNode("div", _hoisted_17, [
          _createElementVNode("button", {
            class: "ghost",
            type: "button",
            onClick: _cache[3] || (_cache[3] = (...args) => (_ctx.openSetup && _ctx.openSetup(...args)))
          }, _toDisplayString(_ctx.t('action.programmingSetup')), 1 /* TEXT */),
          _createElementVNode("button", {
            class: "ghost theme-toggle",
            type: "button",
            onClick: _cache[4] || (_cache[4] = (...args) => (_ctx.toggleTheme && _ctx.toggleTheme(...args))),
            "aria-label": _ctx.t('action.theme')
          }, [
            _createElementVNode("span", null, _toDisplayString(_ctx.theme === 'dark' ? '☀' : '☾'), 1 /* TEXT */),
            _createTextVNode(" " + _toDisplayString(_ctx.theme === 'dark' ? _ctx.t('action.lightTheme') : _ctx.t('action.darkTheme')), 1 /* TEXT */)
          ], 8 /* PROPS */, _hoisted_18),
          _createElementVNode("button", {
            class: "ghost",
            type: "button",
            onClick: _cache[5] || (_cache[5] = $event => (_ctx.setLang(_ctx.lang === 'zh' ? 'en' : 'zh')))
          }, _toDisplayString(_ctx.lang === 'zh' ? 'English' : '中文'), 1 /* TEXT */),
          (_ctx.adminToken)
            ? (_openBlock(), _createElementBlock("button", {
                key: 0,
                class: "ghost",
                type: "button",
                onClick: _cache[6] || (_cache[6] = (...args) => (_ctx.logoutAdmin && _ctx.logoutAdmin(...args)))
              }, _toDisplayString(_ctx.t('auth.logout')), 1 /* TEXT */))
            : _createCommentVNode("v-if", true),
          _createElementVNode("button", {
            type: "button",
            disabled: _ctx.refreshing,
            onClick: _cache[7] || (_cache[7] = (...args) => (_ctx.refresh && _ctx.refresh(...args)))
          }, _toDisplayString(_ctx.refreshing ? _ctx.t('action.refreshing') : _ctx.t('action.refresh')), 9 /* TEXT, PROPS */, _hoisted_19)
        ])
      ]),
      (_ctx.refreshError)
        ? (_openBlock(), _createElementBlock("div", _hoisted_20, _toDisplayString(_ctx.refreshError), 1 /* TEXT */))
        : _createCommentVNode("v-if", true),
      _withDirectives(_createElementVNode("section", _hoisted_21, [
        _createElementVNode("article", _hoisted_22, [
          _createElementVNode("div", null, [
            _createElementVNode("p", _hoisted_23, _toDisplayString(_ctx.t('dashboard.gateway')), 1 /* TEXT */),
            _createElementVNode("h2", null, _toDisplayString(_ctx.dashboard?.service?.proxyUrl || `http://localhost:${_ctx.port}`), 1 /* TEXT */),
            _createElementVNode("p", null, _toDisplayString(_ctx.t('dashboard.gatewayCopy')), 1 /* TEXT */)
          ]),
          _createElementVNode("div", _hoisted_24, [
            _createElementVNode("span", {
              class: _normalizeClass(['readiness-pill', _ctx.serviceReadinessClass])
            }, _toDisplayString(_ctx.serviceReadinessLabel), 3 /* TEXT, CLASS */),
            _cache[126] || (_cache[126] = _createElementVNode("span", null, "OpenAI", -1 /* CACHED */)),
            _cache[127] || (_cache[127] = _createElementVNode("span", null, "Anthropic", -1 /* CACHED */)),
            _cache[128] || (_cache[128] = _createElementVNode("span", null, "Gemini", -1 /* CACHED */))
          ])
        ]),
        _createElementVNode("div", _hoisted_25, [
          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.metricCards, (card) => {
            return (_openBlock(), _createElementBlock("article", {
              class: "metric",
              key: card.label
            }, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t(card.label)), 1 /* TEXT */),
              _createElementVNode("strong", null, _toDisplayString(card.value), 1 /* TEXT */)
            ]))
          }), 128 /* KEYED_FRAGMENT */))
        ]),
        (!_ctx.setupComplete)
          ? (_openBlock(), _createElementBlock("article", _hoisted_26, [
              _createElementVNode("div", null, [
                _createElementVNode("p", _hoisted_27, _toDisplayString(_ctx.t('setup.progressEyebrow')), 1 /* TEXT */),
                _createElementVNode("h2", null, _toDisplayString(_ctx.t('setup.progressTitle')), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_28, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.setupSteps, (step) => {
                  return (_openBlock(), _createElementBlock("button", {
                    key: step.id,
                    class: _normalizeClass(["setup-progress-step", {done: step.done}]),
                    type: "button",
                    disabled: step.done,
                    onClick: $event => (_ctx.openSetupStep(step))
                  }, [
                    _createElementVNode("span", null, _toDisplayString(step.done ? '✓' : '→'), 1 /* TEXT */),
                    _createElementVNode("strong", null, _toDisplayString(_ctx.t(step.label)), 1 /* TEXT */),
                    _createElementVNode("small", null, _toDisplayString(_ctx.t(step.done ? 'setup.stepDone' : 'setup.stepOpen')), 1 /* TEXT */)
                  ], 10 /* CLASS, PROPS */, _hoisted_29))
                }), 128 /* KEYED_FRAGMENT */))
              ])
            ]))
          : _createCommentVNode("v-if", true),
        _createElementVNode("div", _hoisted_30, [
          _createElementVNode("article", _hoisted_31, [
            _createElementVNode("div", _hoisted_32, [
              _createElementVNode("h2", null, _toDisplayString(_ctx.t('nav.providers')), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_33, [
                _createElementVNode("button", {
                  class: "ghost",
                  type: "button",
                  onClick: _cache[8] || (_cache[8] = (...args) => (_ctx.openProviderForm && _ctx.openProviderForm(...args)))
                }, _toDisplayString(_ctx.t('action.addProvider')), 1 /* TEXT */),
                _createElementVNode("button", {
                  class: "ghost",
                  type: "button",
                  onClick: _cache[9] || (_cache[9] = $event => (_ctx.openKeyForm()))
                }, _toDisplayString(_ctx.t('action.addKey')), 1 /* TEXT */)
              ])
            ]),
            _createElementVNode("div", _hoisted_34, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providers, (p) => {
                return (_openBlock(), _createElementBlock("div", {
                  key: p.id,
                  class: "compact-row"
                }, [
                  _createElementVNode("div", null, [
                    _createElementVNode("strong", null, _toDisplayString(p.name), 1 /* TEXT */),
                    _createElementVNode("small", null, _toDisplayString(_ctx.providerTypeLabel(p.type)) + " · " + _toDisplayString(p.baseUrl), 1 /* TEXT */)
                  ]),
                  _createElementVNode("span", {
                    class: _normalizeClass(['pill', p.enabled ? 'ok' : 'bad'])
                  }, _toDisplayString(p.enabled ? _ctx.t('status.enabled') : _ctx.t('status.disabled')), 3 /* TEXT, CLASS */)
                ]))
              }), 128 /* KEYED_FRAGMENT */)),
              (!_ctx.providers.length)
                ? (_openBlock(), _createElementBlock("div", _hoisted_35, [
                    _createElementVNode("strong", null, _toDisplayString(_ctx.t('empty.providers')), 1 /* TEXT */),
                    _createElementVNode("small", null, _toDisplayString(_ctx.t('empty.providersHint')), 1 /* TEXT */)
                  ]))
                : _createCommentVNode("v-if", true)
            ])
          ]),
          _createElementVNode("article", _hoisted_36, [
            _createElementVNode("div", _hoisted_37, [
              _createElementVNode("h2", null, _toDisplayString(_ctx.t('dashboard.recent')), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('dashboard.recentCount', { count: _ctx.recentLogs.length })), 1 /* TEXT */)
            ]),
            _createElementVNode("div", _hoisted_38, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.recentLogs, (log) => {
                return (_openBlock(), _createElementBlock("div", {
                  key: log.id,
                  class: _normalizeClass(['log-row', 'traffic-row', _ctx.logStatusClass(log.status)])
                }, [
                  _createElementVNode("span", _hoisted_39, _toDisplayString(_ctx.logStatusLabel(log.status)), 1 /* TEXT */),
                  _cache[129] || (_cache[129] = _createElementVNode("span", {
                    class: "traffic-marker",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_40, [
                    _createElementVNode("span", _hoisted_41, _toDisplayString(log.status || '-'), 1 /* TEXT */),
                    _createElementVNode("strong", _hoisted_42, _toDisplayString(_ctx.logProtocolLabel(log.inboundProtocol)), 1 /* TEXT */),
                    _createElementVNode("span", _hoisted_43, _toDisplayString(log.latencyMs) + " ms", 1 /* TEXT */),
                    _createElementVNode("time", {
                      class: "traffic-time",
                      datetime: log.createdAt
                    }, _toDisplayString(_ctx.formatShortTime(log.createdAt)), 9 /* TEXT, PROPS */, _hoisted_44)
                  ]),
                  _createElementVNode("div", _hoisted_45, [
                    _createElementVNode("span", {
                      class: _normalizeClass(['traffic-model', { muted: !log.model || String(log.model).toLowerCase() === 'auto' }])
                    }, _toDisplayString(_ctx.logModelLabel(log.model)), 3 /* TEXT, CLASS */),
                    (log.upstreamModel && log.upstreamModel !== log.model)
                      ? (_openBlock(), _createElementBlock("span", _hoisted_46, _toDisplayString(log.upstreamModel), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true),
                    (log.attempts > 1)
                      ? (_openBlock(), _createElementBlock("span", _hoisted_47, _toDisplayString(log.attempts) + " " + _toDisplayString(_ctx.t('logs.attempts')), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true),
                    (log.providerId)
                      ? (_openBlock(), _createElementBlock("span", _hoisted_48, _toDisplayString(log.providerId), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true),
                    (log.errorType)
                      ? (_openBlock(), _createElementBlock("span", _hoisted_49, _toDisplayString(log.errorType), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ])
                ], 2 /* CLASS */))
              }), 128 /* KEYED_FRAGMENT */)),
              (!_ctx.recentLogs.length)
                ? (_openBlock(), _createElementBlock("div", _hoisted_50, [
                    _createElementVNode("strong", null, _toDisplayString(_ctx.t('empty.logs')), 1 /* TEXT */),
                    _createElementVNode("small", null, _toDisplayString(_ctx.t('empty.logsHint')), 1 /* TEXT */)
                  ]))
                : _createCommentVNode("v-if", true)
            ])
          ])
        ])
      ], 512 /* NEED_PATCH */), [
        [_vShow, _ctx.activeSection === 'dashboard']
      ]),
      _withDirectives(_createElementVNode("section", _hoisted_51, [
        _createElementVNode("article", _hoisted_52, [
          _createElementVNode("div", _hoisted_53, [
            _createElementVNode("div", _hoisted_54, [
              _createElementVNode("button", {
                class: "ghost",
                type: "button",
                onClick: _cache[10] || (_cache[10] = (...args) => (_ctx.refreshBalances && _ctx.refreshBalances(...args))),
                disabled: _ctx.balanceRefreshing
              }, _toDisplayString(_ctx.balanceRefreshing ? _ctx.t('action.refreshingBalance') : _ctx.t('action.refreshBalance')), 9 /* TEXT, PROPS */, _hoisted_55),
              _createElementVNode("button", {
                class: "ghost",
                type: "button",
                onClick: _cache[11] || (_cache[11] = (...args) => (_ctx.testAllKeys && _ctx.testAllKeys(...args))),
                disabled: _ctx.testingAllKeys || !_ctx.keys.length
              }, _toDisplayString(_ctx.testingAllKeys ? _ctx.t('action.testingAllKeys') : _ctx.t('action.testAllKeys')), 9 /* TEXT, PROPS */, _hoisted_56),
              _createElementVNode("button", {
                type: "button",
                onClick: _cache[12] || (_cache[12] = (...args) => (_ctx.openProviderForm && _ctx.openProviderForm(...args)))
              }, _toDisplayString(_ctx.t('action.addProvider')), 1 /* TEXT */)
            ])
          ]),
          (_ctx.bulkTestSummary)
            ? (_openBlock(), _createElementBlock("div", _hoisted_57, [
                _createElementVNode("strong", null, _toDisplayString(_ctx.t('keyTest.bulkComplete')), 1 /* TEXT */),
                _createElementVNode("span", null, _toDisplayString(_ctx.t('keyTest.bulkSummary', _ctx.bulkTestSummary)), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_58, [
            _createElementVNode("div", _hoisted_59, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('provider.summaryProviders')), 1 /* TEXT */),
              _createElementVNode("strong", null, _toDisplayString(_ctx.providers.length), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('provider.summaryProvidersCopy')), 1 /* TEXT */)
            ]),
            _createElementVNode("div", _hoisted_60, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('provider.summaryKeys')), 1 /* TEXT */),
              _createElementVNode("strong", null, _toDisplayString(_ctx.keys.length), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('provider.summaryKeysCopy')), 1 /* TEXT */)
            ]),
            _createElementVNode("div", _hoisted_61, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('provider.summaryEndpoint')), 1 /* TEXT */),
              _createElementVNode("code", null, _toDisplayString(_ctx.dashboard?.service?.proxyUrl || 'http://localhost:18787'), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('provider.summaryEndpointCopy')), 1 /* TEXT */)
            ])
          ]),
          (_ctx.providerFormOpen && !_ctx.providerForm.editingId)
            ? (_openBlock(), _createElementBlock("form", {
                key: 1,
                class: "form-grid top-create-form",
                "data-testid": "provider-form",
                onSubmit: _cache[27] || (_cache[27] = _withModifiers((...args) => (_ctx.saveProvider && _ctx.saveProvider(...args)), ["prevent"]))
              }, [
                _createElementVNode("div", _hoisted_62, [
                  _createElementVNode("strong", null, _toDisplayString(_ctx.t('provider.addTitle')), 1 /* TEXT */),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('provider.addCopy')), 1 /* TEXT */)
                ]),
                (_ctx.formError)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_63, _toDisplayString(_ctx.formError), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("label", _hoisted_64, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.providerId')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((_ctx.providerForm.id) = $event)),
                    disabled: !!_ctx.providerForm.editingId,
                    placeholder: _ctx.t('placeholder.providerId')
                  }, null, 8 /* PROPS */, _hoisted_65), [
                    [
                      _vModelText,
                      _ctx.providerForm.id,
                      void 0,
                      { trim: true }
                    ]
                  ]),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.providerId')), 1 /* TEXT */)
                ]),
                _createElementVNode("label", _hoisted_66, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.providerName')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((_ctx.providerForm.name) = $event)),
                    placeholder: _ctx.t('placeholder.name')
                  }, null, 8 /* PROPS */, _hoisted_67), [
                    [
                      _vModelText,
                      _ctx.providerForm.name,
                      void 0,
                      { trim: true }
                    ]
                  ]),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.providerName')), 1 /* TEXT */)
                ]),
                _createElementVNode("label", _hoisted_68, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.providerType')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("select", {
                    "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((_ctx.providerForm.type) = $event))
                  }, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerTypes, (type) => {
                      return (_openBlock(), _createElementBlock("option", {
                        key: type.value,
                        value: type.value
                      }, _toDisplayString(type.label), 9 /* TEXT, PROPS */, _hoisted_69))
                    }), 128 /* KEYED_FRAGMENT */))
                  ], 512 /* NEED_PATCH */), [
                    [_vModelSelect, _ctx.providerForm.type]
                  ]),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.providerType')), 1 /* TEXT */)
                ]),
                _createElementVNode("label", _hoisted_70, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.baseUrl')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((_ctx.providerForm.baseUrl) = $event)),
                    placeholder: _ctx.t('placeholder.baseUrl')
                  }, null, 8 /* PROPS */, _hoisted_71), [
                    [
                      _vModelText,
                      _ctx.providerForm.baseUrl,
                      void 0,
                      { trim: true }
                    ]
                  ]),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.baseUrl')), 1 /* TEXT */)
                ]),
                _createElementVNode("label", _hoisted_72, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.balancePath')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((_ctx.providerForm.balancePath) = $event)),
                    placeholder: _ctx.t('placeholder.balancePath')
                  }, null, 8 /* PROPS */, _hoisted_73), [
                    [
                      _vModelText,
                      _ctx.providerForm.balancePath,
                      void 0,
                      { trim: true }
                    ]
                  ]),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.balancePath')), 1 /* TEXT */)
                ]),
                _createElementVNode("label", _hoisted_74, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.providerPriority')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((_ctx.providerForm.priority) = $event)),
                    type: "number",
                    min: "0",
                    max: "1000",
                    placeholder: _ctx.t('placeholder.priority')
                  }, null, 8 /* PROPS */, _hoisted_75), [
                    [
                      _vModelText,
                      _ctx.providerForm.priority,
                      void 0,
                      { number: true }
                    ]
                  ]),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.providerPriority')), 1 /* TEXT */)
                ]),
                _createElementVNode("label", _hoisted_76, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.defaultModel')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("select", {
                    "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((_ctx.providerForm.defaultModel) = $event))
                  }, [
                    _createElementVNode("option", _hoisted_77, _toDisplayString(_ctx.t('model.useRequestDefault')), 1 /* TEXT */),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerModelOptions(_ctx.providerForm.id || _ctx.providerForm.editingId), (model) => {
                      return (_openBlock(), _createElementBlock("option", {
                        key: model,
                        value: model
                      }, _toDisplayString(model), 9 /* TEXT, PROPS */, _hoisted_78))
                    }), 128 /* KEYED_FRAGMENT */))
                  ], 512 /* NEED_PATCH */), [
                    [_vModelSelect, _ctx.providerForm.defaultModel]
                  ]),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('model.providerHint')), 1 /* TEXT */)
                ]),
                _createElementVNode("div", _hoisted_79, [
                  (!_ctx.providerForm.editingId)
                    ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                        _createElementVNode("strong", null, _toDisplayString(_ctx.t('provider.firstKeyTitle')), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(_ctx.t('provider.firstKeyCopy')), 1 /* TEXT */)
                      ], 64 /* STABLE_FRAGMENT */))
                    : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                        _createElementVNode("strong", null, _toDisplayString(_ctx.t('action.editProvider')), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(_ctx.providerForm.baseUrl), 1 /* TEXT */)
                      ], 64 /* STABLE_FRAGMENT */))
                ]),
                (!_ctx.providerForm.editingId)
                  ? (_openBlock(), _createElementBlock("label", _hoisted_80, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keyName')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((_ctx.providerForm.firstKeyName) = $event)),
                        placeholder: _ctx.t('placeholder.firstKeyName')
                      }, null, 8 /* PROPS */, _hoisted_81), [
                        [
                          _vModelText,
                          _ctx.providerForm.firstKeyName,
                          void 0,
                          { trim: true }
                        ]
                      ]),
                      _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.keyName')), 1 /* TEXT */)
                    ]))
                  : _createCommentVNode("v-if", true),
                (!_ctx.providerForm.editingId)
                  ? (_openBlock(), _createElementBlock("label", _hoisted_82, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keySecret')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((_ctx.providerForm.firstKeySecret) = $event)),
                        type: "password",
                        placeholder: _ctx.t('placeholder.firstKeySecret'),
                        autocomplete: "off"
                      }, null, 8 /* PROPS */, _hoisted_83), [
                        [
                          _vModelText,
                          _ctx.providerForm.firstKeySecret,
                          void 0,
                          { trim: true }
                        ]
                      ]),
                      _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.keySecret')), 1 /* TEXT */)
                    ]))
                  : _createCommentVNode("v-if", true),
                (!_ctx.providerForm.editingId)
                  ? (_openBlock(), _createElementBlock("label", _hoisted_84, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keyPriority')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((_ctx.providerForm.firstKeyPriority) = $event)),
                        type: "number",
                        min: "0",
                        max: "1000",
                        placeholder: _ctx.t('placeholder.keyPriority')
                      }, null, 8 /* PROPS */, _hoisted_85), [
                        [
                          _vModelText,
                          _ctx.providerForm.firstKeyPriority,
                          void 0,
                          { number: true }
                        ]
                      ]),
                      _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.keyPriority')), 1 /* TEXT */)
                    ]))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("details", _hoisted_86, [
                  _createElementVNode("summary", null, _toDisplayString(_ctx.t('provider.modelMapTitle')), 1 /* TEXT */),
                  _createElementVNode("p", null, _toDisplayString(_ctx.t('provider.modelMapCopy')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("textarea", {
                    "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((_ctx.providerForm.modelMap) = $event)),
                    spellcheck: "false",
                    placeholder: _ctx.t('placeholder.modelMap')
                  }, null, 8 /* PROPS */, _hoisted_87), [
                    [_vModelText, _ctx.providerForm.modelMap]
                  ]),
                  _createElementVNode("div", _hoisted_88, [
                    _createElementVNode("button", {
                      class: "ghost",
                      type: "button",
                      onClick: _cache[24] || (_cache[24] = $event => (_ctx.providerForm.modelMap = '{}'))
                    }, _toDisplayString(_ctx.t('action.emptyMap')), 1 /* TEXT */),
                    _createElementVNode("button", {
                      class: "ghost",
                      type: "button",
                      onClick: _cache[25] || (_cache[25] = $event => (_ctx.providerForm.modelMap = _ctx.modelMapExample))
                    }, _toDisplayString(_ctx.t('action.exampleMap')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_89, [
                  _createElementVNode("button", {
                    class: "ghost",
                    type: "button",
                    "data-testid": "cancel-provider",
                    onClick: _cache[26] || (_cache[26] = (...args) => (_ctx.cancelProviderForm && _ctx.cancelProviderForm(...args)))
                  }, _toDisplayString(_ctx.t('action.cancel')), 1 /* TEXT */),
                  _createElementVNode("button", {
                    type: "submit",
                    disabled: _ctx.actionBusy
                  }, _toDisplayString(_ctx.t(_ctx.providerForm.editingId ? 'action.updateProvider' : 'action.saveProvider')), 9 /* TEXT, PROPS */, _hoisted_90)
                ])
              ], 32 /* NEED_HYDRATION */))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_91, [
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providers, (p) => {
              return (_openBlock(), _createElementBlock("article", {
                key: p.id,
                class: "provider-card"
              }, [
                _createElementVNode("div", _hoisted_92, [
                  _createElementVNode("div", null, [
                    _createElementVNode("div", _hoisted_93, [
                      _createElementVNode("code", null, _toDisplayString(p.id), 1 /* TEXT */),
                      _createElementVNode("span", {
                        class: _normalizeClass(['pill', p.enabled ? 'ok' : 'bad'])
                      }, _toDisplayString(p.enabled ? _ctx.t('status.enabled') : _ctx.t('status.disabled')), 3 /* TEXT, CLASS */),
                      _createElementVNode("span", _hoisted_94, _toDisplayString(_ctx.providerTypeLabel(p.type)), 1 /* TEXT */)
                    ]),
                    _createElementVNode("h3", null, _toDisplayString(p.name), 1 /* TEXT */),
                    _createElementVNode("small", _hoisted_95, _toDisplayString(p.baseUrl), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", _hoisted_96, [
                    _createElementVNode("button", {
                      type: "button",
                      onClick: $event => (_ctx.openKeyForm(p))
                    }, _toDisplayString(_ctx.t('action.addKey')), 9 /* TEXT, PROPS */, _hoisted_97),
                    _createElementVNode("button", {
                      class: "ghost",
                      type: "button",
                      onClick: $event => (_ctx.editProvider(p))
                    }, _toDisplayString(_ctx.t('action.editProvider')), 9 /* TEXT, PROPS */, _hoisted_98),
                    _createElementVNode("button", {
                      class: "ghost",
                      type: "button",
                      onClick: $event => (_ctx.toggleProvider(p))
                    }, _toDisplayString(p.enabled ? _ctx.t('action.disable') : _ctx.t('action.enable')), 9 /* TEXT, PROPS */, _hoisted_99),
                    _createElementVNode("button", {
                      class: "danger",
                      type: "button",
                      onClick: $event => (_ctx.deleteProvider(p))
                    }, _toDisplayString(_ctx.t('action.delete')), 9 /* TEXT, PROPS */, _hoisted_100)
                  ])
                ]),
                (_ctx.providerFormOpen && _ctx.providerForm.editingId === p.id)
                  ? (_openBlock(), _createElementBlock("form", {
                      key: 0,
                      class: "form-grid inline-edit-form provider-inline-form",
                      "data-testid": "provider-form",
                      onSubmit: _cache[39] || (_cache[39] = _withModifiers((...args) => (_ctx.saveProvider && _ctx.saveProvider(...args)), ["prevent"]))
                    }, [
                      _createElementVNode("div", _hoisted_101, [
                        _createElementVNode("strong", null, _toDisplayString(_ctx.t('action.editProvider')), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(p.name) + " · " + _toDisplayString(p.baseUrl), 1 /* TEXT */)
                      ]),
                      (_ctx.formError)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_102, _toDisplayString(_ctx.formError), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("label", _hoisted_103, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.providerId')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((_ctx.providerForm.id) = $event)),
                          disabled: "",
                          placeholder: _ctx.t('placeholder.providerId')
                        }, null, 8 /* PROPS */, _hoisted_104), [
                          [
                            _vModelText,
                            _ctx.providerForm.id,
                            void 0,
                            { trim: true }
                          ]
                        ])
                      ]),
                      _createElementVNode("label", _hoisted_105, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.providerName')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((_ctx.providerForm.name) = $event)),
                          placeholder: _ctx.t('placeholder.name')
                        }, null, 8 /* PROPS */, _hoisted_106), [
                          [
                            _vModelText,
                            _ctx.providerForm.name,
                            void 0,
                            { trim: true }
                          ]
                        ])
                      ]),
                      _createElementVNode("label", _hoisted_107, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.providerType')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("select", {
                          "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((_ctx.providerForm.type) = $event))
                        }, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerTypes, (type) => {
                            return (_openBlock(), _createElementBlock("option", {
                              key: type.value,
                              value: type.value
                            }, _toDisplayString(type.label), 9 /* TEXT, PROPS */, _hoisted_108))
                          }), 128 /* KEYED_FRAGMENT */))
                        ], 512 /* NEED_PATCH */), [
                          [_vModelSelect, _ctx.providerForm.type]
                        ])
                      ]),
                      _createElementVNode("label", _hoisted_109, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.baseUrl')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((_ctx.providerForm.baseUrl) = $event)),
                          placeholder: _ctx.t('placeholder.baseUrl')
                        }, null, 8 /* PROPS */, _hoisted_110), [
                          [
                            _vModelText,
                            _ctx.providerForm.baseUrl,
                            void 0,
                            { trim: true }
                          ]
                        ])
                      ]),
                      _createElementVNode("label", _hoisted_111, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.balancePath')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((_ctx.providerForm.balancePath) = $event)),
                          placeholder: _ctx.t('placeholder.balancePath')
                        }, null, 8 /* PROPS */, _hoisted_112), [
                          [
                            _vModelText,
                            _ctx.providerForm.balancePath,
                            void 0,
                            { trim: true }
                          ]
                        ])
                      ]),
                      _createElementVNode("label", _hoisted_113, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.providerPriority')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[33] || (_cache[33] = $event => ((_ctx.providerForm.priority) = $event)),
                          type: "number",
                          min: "0",
                          max: "1000",
                          placeholder: _ctx.t('placeholder.priority')
                        }, null, 8 /* PROPS */, _hoisted_114), [
                          [
                            _vModelText,
                            _ctx.providerForm.priority,
                            void 0,
                            { number: true }
                          ]
                        ])
                      ]),
                      _createElementVNode("label", _hoisted_115, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.defaultModel')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("select", {
                          "onUpdate:modelValue": _cache[34] || (_cache[34] = $event => ((_ctx.providerForm.defaultModel) = $event))
                        }, [
                          _createElementVNode("option", _hoisted_116, _toDisplayString(_ctx.t('model.useRequestDefault')), 1 /* TEXT */),
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerModelOptions(_ctx.providerForm.id || _ctx.providerForm.editingId), (model) => {
                            return (_openBlock(), _createElementBlock("option", {
                              key: model,
                              value: model
                            }, _toDisplayString(model), 9 /* TEXT, PROPS */, _hoisted_117))
                          }), 128 /* KEYED_FRAGMENT */))
                        ], 512 /* NEED_PATCH */), [
                          [_vModelSelect, _ctx.providerForm.defaultModel]
                        ]),
                        _createElementVNode("small", null, _toDisplayString(_ctx.t('model.providerHint')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("details", _hoisted_118, [
                        _createElementVNode("summary", null, _toDisplayString(_ctx.t('provider.modelMapTitle')), 1 /* TEXT */),
                        _createElementVNode("p", null, _toDisplayString(_ctx.t('provider.modelMapCopy')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("textarea", {
                          "onUpdate:modelValue": _cache[35] || (_cache[35] = $event => ((_ctx.providerForm.modelMap) = $event)),
                          spellcheck: "false",
                          placeholder: _ctx.t('placeholder.modelMap')
                        }, null, 8 /* PROPS */, _hoisted_119), [
                          [_vModelText, _ctx.providerForm.modelMap]
                        ]),
                        _createElementVNode("div", _hoisted_120, [
                          _createElementVNode("button", {
                            class: "ghost",
                            type: "button",
                            onClick: _cache[36] || (_cache[36] = $event => (_ctx.providerForm.modelMap = '{}'))
                          }, _toDisplayString(_ctx.t('action.emptyMap')), 1 /* TEXT */),
                          _createElementVNode("button", {
                            class: "ghost",
                            type: "button",
                            onClick: _cache[37] || (_cache[37] = $event => (_ctx.providerForm.modelMap = _ctx.modelMapExample))
                          }, _toDisplayString(_ctx.t('action.exampleMap')), 1 /* TEXT */)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_121, [
                        _createElementVNode("button", {
                          class: "ghost",
                          type: "button",
                          "data-testid": "cancel-provider",
                          onClick: _cache[38] || (_cache[38] = (...args) => (_ctx.cancelProviderForm && _ctx.cancelProviderForm(...args)))
                        }, _toDisplayString(_ctx.t('action.cancel')), 1 /* TEXT */),
                        _createElementVNode("button", {
                          type: "submit",
                          disabled: _ctx.actionBusy
                        }, _toDisplayString(_ctx.t('action.updateProvider')), 9 /* TEXT, PROPS */, _hoisted_122)
                      ])
                    ], 32 /* NEED_HYDRATION */))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("div", _hoisted_123, [
                  _createElementVNode("div", null, [
                    _createElementVNode("span", null, _toDisplayString(_ctx.t('table.priority')), 1 /* TEXT */),
                    _createElementVNode("strong", null, _toDisplayString(p.priority), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", null, [
                    _createElementVNode("span", null, _toDisplayString(_ctx.t('table.keys')), 1 /* TEXT */),
                    _createElementVNode("strong", null, _toDisplayString(_ctx.providerKeys(p.id).length), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", null, [
                    _createElementVNode("span", null, _toDisplayString(_ctx.t('model.currentDefault')), 1 /* TEXT */),
                    _createElementVNode("strong", null, _toDisplayString(_ctx.modelMapDefault(p.modelMap) || _ctx.t('model.useRequestDefault')), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", null, [
                    _createElementVNode("span", null, _toDisplayString(_ctx.t('table.balance')), 1 /* TEXT */),
                    _createElementVNode("strong", {
                      class: _normalizeClass(_ctx.providerBalanceClass(p.id))
                    }, _toDisplayString(_ctx.providerBalanceText(p.id)), 3 /* TEXT, CLASS */)
                  ]),
                  _createElementVNode("div", null, [
                    _createElementVNode("span", null, _toDisplayString(_ctx.t('provider.apiEndpoint')), 1 /* TEXT */),
                    _createElementVNode("code", null, _toDisplayString(_ctx.providerApiEndpoint(p)), 1 /* TEXT */)
                  ])
                ]),
                (_ctx.keyFormOpen && !_ctx.keyForm.editingId && _ctx.keyForm.providerId === p.id)
                  ? (_openBlock(), _createElementBlock("form", {
                      key: 1,
                      class: "form-grid inline-edit-form key-inline-form",
                      "data-testid": "key-form",
                      onSubmit: _cache[47] || (_cache[47] = _withModifiers((...args) => (_ctx.saveKey && _ctx.saveKey(...args)), ["prevent"]))
                    }, [
                      _createElementVNode("div", _hoisted_124, [
                        _createElementVNode("strong", null, _toDisplayString(_ctx.t('action.addKey')), 1 /* TEXT */),
                        _createElementVNode("small", null, _toDisplayString(_ctx.t('key.addCopy')) + " · " + _toDisplayString(p.name) + " · " + _toDisplayString(p.baseUrl), 1 /* TEXT */)
                      ]),
                      (_ctx.formError)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_125, _toDisplayString(_ctx.formError), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("label", _hoisted_126, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('table.provider')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("select", {
                          "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((_ctx.keyForm.providerId) = $event)),
                          disabled: ""
                        }, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providers, (provider) => {
                            return (_openBlock(), _createElementBlock("option", {
                              key: provider.id,
                              value: provider.id
                            }, _toDisplayString(provider.name) + " (" + _toDisplayString(provider.id) + ")", 9 /* TEXT, PROPS */, _hoisted_127))
                          }), 128 /* KEYED_FRAGMENT */))
                        ], 512 /* NEED_PATCH */), [
                          [_vModelSelect, _ctx.keyForm.providerId]
                        ]),
                        _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.keyProvider')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("label", _hoisted_128, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keyName')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((_ctx.keyForm.name) = $event)),
                          placeholder: _ctx.t('placeholder.keyDisplayName')
                        }, null, 8 /* PROPS */, _hoisted_129), [
                          [
                            _vModelText,
                            _ctx.keyForm.name,
                            void 0,
                            { trim: true }
                          ]
                        ]),
                        _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.keyName')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("label", _hoisted_130, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keySecret')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[42] || (_cache[42] = $event => ((_ctx.keyForm.secret) = $event)),
                          type: "password",
                          placeholder: _ctx.t('placeholder.secret'),
                          autocomplete: "off"
                        }, null, 8 /* PROPS */, _hoisted_131), [
                          [
                            _vModelText,
                            _ctx.keyForm.secret,
                            void 0,
                            { trim: true }
                          ]
                        ]),
                        _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.keySecret')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("label", _hoisted_132, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keyPriority')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[43] || (_cache[43] = $event => ((_ctx.keyForm.priority) = $event)),
                          type: "number",
                          min: "0",
                          max: "1000",
                          placeholder: _ctx.t('placeholder.priority')
                        }, null, 8 /* PROPS */, _hoisted_133), [
                          [
                            _vModelText,
                            _ctx.keyForm.priority,
                            void 0,
                            { number: true }
                          ]
                        ]),
                        _createElementVNode("small", null, _toDisplayString(_ctx.t('hint.keyPriority')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("label", _hoisted_134, [
                        _createElementVNode("span", null, _toDisplayString(_ctx.t('field.defaultModel')), 1 /* TEXT */),
                        _withDirectives(_createElementVNode("select", {
                          "onUpdate:modelValue": _cache[44] || (_cache[44] = $event => ((_ctx.keyForm.defaultModel) = $event))
                        }, [
                          _createElementVNode("option", _hoisted_135, _toDisplayString(_ctx.t('model.useRequestDefault')), 1 /* TEXT */),
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerModelOptions(_ctx.keyForm.providerId), (model) => {
                            return (_openBlock(), _createElementBlock("option", {
                              key: model,
                              value: model,
                              class: _normalizeClass({ 'flagship-option': _ctx.isFlagshipModel(model) })
                            }, _toDisplayString(_ctx.modelOptionLabel(model)), 11 /* TEXT, CLASS, PROPS */, _hoisted_136))
                          }), 128 /* KEYED_FRAGMENT */))
                        ], 512 /* NEED_PATCH */), [
                          [_vModelSelect, _ctx.keyForm.defaultModel]
                        ]),
                        _createElementVNode("small", null, _toDisplayString(_ctx.t('model.keyHint')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("label", _hoisted_137, [
                        _withDirectives(_createElementVNode("input", {
                          "onUpdate:modelValue": _cache[45] || (_cache[45] = $event => ((_ctx.keyForm.enabled) = $event)),
                          type: "checkbox"
                        }, null, 512 /* NEED_PATCH */), [
                          [_vModelCheckbox, _ctx.keyForm.enabled]
                        ]),
                        _createTextVNode(" " + _toDisplayString(_ctx.t('status.enabled')), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_138, [
                        _createElementVNode("button", {
                          class: "ghost",
                          type: "button",
                          "data-testid": "cancel-key",
                          onClick: _cache[46] || (_cache[46] = (...args) => (_ctx.cancelKeyForm && _ctx.cancelKeyForm(...args)))
                        }, _toDisplayString(_ctx.t('action.cancel')), 1 /* TEXT */),
                        _createElementVNode("button", {
                          type: "submit",
                          disabled: _ctx.actionBusy
                        }, _toDisplayString(_ctx.t('action.saveKey')), 9 /* TEXT, PROPS */, _hoisted_139)
                      ])
                    ], 32 /* NEED_HYDRATION */))
                  : _createCommentVNode("v-if", true),
                (_ctx.providerKeys(p.id).length)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_140, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerKeys(p.id), (k) => {
                        return (_openBlock(), _createElementBlock("div", {
                          key: k.id,
                          class: "key-card"
                        }, [
                          _createElementVNode("div", _hoisted_141, [
                            _createElementVNode("div", null, [
                              _createElementVNode("div", _hoisted_142, [
                                _createElementVNode("strong", _hoisted_143, _toDisplayString(k.name || k.id), 1 /* TEXT */),
                                _createElementVNode("span", _hoisted_144, _toDisplayString(_ctx.t('table.priority')) + " " + _toDisplayString(k.priority), 1 /* TEXT */),
                                (k.manualPreferred)
                                  ? (_openBlock(), _createElementBlock("span", _hoisted_145, _toDisplayString(_ctx.t('status.preferred')), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true),
                                _createElementVNode("span", {
                                  class: _normalizeClass(['pill', k.enabled ? 'ok' : 'bad'])
                                }, _toDisplayString(k.enabled ? _ctx.t('status.enabled') : _ctx.t('status.disabled')), 3 /* TEXT, CLASS */)
                              ]),
                              _createElementVNode("small", null, _toDisplayString(_ctx.t('provider.keyHealth', { ok: k.successCount || 0, fail: k.failureCount || 0 })), 1 /* TEXT */)
                            ]),
                            _createElementVNode("code", _hoisted_146, _toDisplayString(k.keyHint), 1 /* TEXT */)
                          ]),
                          (_ctx.keyFormOpen && _ctx.keyForm.editingId === k.id)
                            ? (_openBlock(), _createElementBlock("form", {
                                key: 0,
                                class: "form-grid inline-edit-form key-inline-form",
                                "data-testid": "key-form",
                                onSubmit: _cache[56] || (_cache[56] = _withModifiers((...args) => (_ctx.saveKey && _ctx.saveKey(...args)), ["prevent"]))
                              }, [
                                _createElementVNode("div", _hoisted_147, [
                                  _createElementVNode("strong", null, _toDisplayString(_ctx.t('action.editKey')), 1 /* TEXT */),
                                  _createElementVNode("small", {
                                    class: "key-edit-context",
                                    title: k.id
                                  }, _toDisplayString(p.name) + " · " + _toDisplayString(_ctx.t('table.internalId')) + ": " + _toDisplayString(k.id), 9 /* TEXT, PROPS */, _hoisted_148)
                                ]),
                                (_ctx.formError)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_149, _toDisplayString(_ctx.formError), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true),
                                _createElementVNode("label", _hoisted_150, [
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('table.provider')), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("select", {
                                    "onUpdate:modelValue": _cache[48] || (_cache[48] = $event => ((_ctx.keyForm.providerId) = $event)),
                                    disabled: ""
                                  }, [
                                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providers, (provider) => {
                                      return (_openBlock(), _createElementBlock("option", {
                                        key: provider.id,
                                        value: provider.id
                                      }, _toDisplayString(provider.name) + " (" + _toDisplayString(provider.id) + ")", 9 /* TEXT, PROPS */, _hoisted_151))
                                    }), 128 /* KEYED_FRAGMENT */))
                                  ], 512 /* NEED_PATCH */), [
                                    [_vModelSelect, _ctx.keyForm.providerId]
                                  ])
                                ]),
                                _createElementVNode("label", _hoisted_152, [
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keyName')), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("input", {
                                    "onUpdate:modelValue": _cache[49] || (_cache[49] = $event => ((_ctx.keyForm.name) = $event)),
                                    placeholder: _ctx.t('placeholder.keyDisplayName')
                                  }, null, 8 /* PROPS */, _hoisted_153), [
                                    [
                                      _vModelText,
                                      _ctx.keyForm.name,
                                      void 0,
                                      { trim: true }
                                    ]
                                  ])
                                ]),
                                _createElementVNode("label", _hoisted_154, [
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keySecret')), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("input", {
                                    "onUpdate:modelValue": _cache[50] || (_cache[50] = $event => ((_ctx.keyForm.secret) = $event)),
                                    type: "password",
                                    placeholder: _ctx.t('placeholder.secretKeep'),
                                    autocomplete: "off"
                                  }, null, 8 /* PROPS */, _hoisted_155), [
                                    [
                                      _vModelText,
                                      _ctx.keyForm.secret,
                                      void 0,
                                      { trim: true }
                                    ]
                                  ])
                                ]),
                                _createElementVNode("label", _hoisted_156, [
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.keyPriority')), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("input", {
                                    "onUpdate:modelValue": _cache[51] || (_cache[51] = $event => ((_ctx.keyForm.priority) = $event)),
                                    type: "number",
                                    min: "0",
                                    max: "1000",
                                    placeholder: _ctx.t('placeholder.priority')
                                  }, null, 8 /* PROPS */, _hoisted_157), [
                                    [
                                      _vModelText,
                                      _ctx.keyForm.priority,
                                      void 0,
                                      { number: true }
                                    ]
                                  ])
                                ]),
                                _createElementVNode("label", _hoisted_158, [
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('field.defaultModel')), 1 /* TEXT */),
                                  _withDirectives(_createElementVNode("select", {
                                    "onUpdate:modelValue": _cache[52] || (_cache[52] = $event => ((_ctx.keyForm.defaultModel) = $event))
                                  }, [
                                    _createElementVNode("option", _hoisted_159, _toDisplayString(_ctx.t('model.useRequestDefault')), 1 /* TEXT */),
                                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerModelOptions(_ctx.keyForm.providerId), (model) => {
                                      return (_openBlock(), _createElementBlock("option", {
                                        key: model,
                                        value: model,
                                        class: _normalizeClass({ 'flagship-option': _ctx.isFlagshipModel(model) })
                                      }, _toDisplayString(_ctx.modelOptionLabel(model)), 11 /* TEXT, CLASS, PROPS */, _hoisted_160))
                                    }), 128 /* KEYED_FRAGMENT */))
                                  ], 512 /* NEED_PATCH */), [
                                    [_vModelSelect, _ctx.keyForm.defaultModel]
                                  ]),
                                  _createElementVNode("small", null, _toDisplayString(_ctx.t('model.keyHint')), 1 /* TEXT */)
                                ]),
                                _createElementVNode("label", _hoisted_161, [
                                  _withDirectives(_createElementVNode("input", {
                                    "onUpdate:modelValue": _cache[53] || (_cache[53] = $event => ((_ctx.keyForm.enabled) = $event)),
                                    type: "checkbox"
                                  }, null, 512 /* NEED_PATCH */), [
                                    [_vModelCheckbox, _ctx.keyForm.enabled]
                                  ]),
                                  _createTextVNode(" " + _toDisplayString(_ctx.t('status.enabled')), 1 /* TEXT */)
                                ]),
                                _createElementVNode("section", _hoisted_162, [
                                  _createElementVNode("div", _hoisted_163, [
                                    _createElementVNode("div", null, [
                                      _createElementVNode("div", _hoisted_164, [
                                        _createElementVNode("strong", null, _toDisplayString(_ctx.t('model.inventory')), 1 /* TEXT */),
                                        _createElementVNode("span", {
                                          class: _normalizeClass(['pill', _ctx.discoveryStatusClass(p.id)])
                                        }, _toDisplayString(_ctx.discoveryStatusText(p.id)), 3 /* TEXT, CLASS */),
                                        _createElementVNode("span", _hoisted_165, _toDisplayString(_ctx.providerDiscoveredModels(p.id).length), 1 /* TEXT */)
                                      ]),
                                      (_ctx.discoveryForProvider(p.id).lastSuccessAt)
                                        ? (_openBlock(), _createElementBlock("small", _hoisted_166, _toDisplayString(_ctx.t('model.lastDiscovered')) + " " + _toDisplayString(_ctx.formatGatewayTime(_ctx.discoveryForProvider(p.id).lastSuccessAt)), 1 /* TEXT */))
                                        : (_openBlock(), _createElementBlock("small", _hoisted_167, _toDisplayString(_ctx.t('model.notDiscovered')), 1 /* TEXT */))
                                    ]),
                                    _createElementVNode("button", {
                                      class: "ghost",
                                      type: "button",
                                      disabled: _ctx.refreshingProviderId === p.id || !_ctx.providerKeys(p.id).length,
                                      onClick: $event => (_ctx.refreshProviderModels(p))
                                    }, _toDisplayString(_ctx.refreshingProviderId === p.id ? _ctx.t('action.discoveringModels') : _ctx.t('action.refreshModels')), 9 /* TEXT, PROPS */, _hoisted_168)
                                  ]),
                                  (_ctx.providerModelPreview(p.id).length)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_169, [
                                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerModelPreview(p.id), (model) => {
                                          return (_openBlock(), _createElementBlock("code", {
                                            key: model,
                                            class: "model-chip"
                                          }, _toDisplayString(model), 1 /* TEXT */))
                                        }), 128 /* KEYED_FRAGMENT */)),
                                        (_ctx.providerDiscoveredModels(p.id).length > _ctx.providerModelPreview(p.id).length)
                                          ? (_openBlock(), _createElementBlock("span", _hoisted_170, "+" + _toDisplayString(_ctx.providerDiscoveredModels(p.id).length - _ctx.providerModelPreview(p.id).length), 1 /* TEXT */))
                                          : _createCommentVNode("v-if", true)
                                      ]))
                                    : (_ctx.discoveryForProvider(p.id).lastError)
                                      ? (_openBlock(), _createElementBlock("small", _hoisted_171, _toDisplayString(_ctx.discoveryForProvider(p.id).lastError), 1 /* TEXT */))
                                      : (_openBlock(), _createElementBlock("small", _hoisted_172, _toDisplayString(_ctx.t('model.inventoryEmpty')), 1 /* TEXT */)),
                                  (_ctx.providerModelPolicyOptions(p.id).length)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_173, [
                                        _createElementVNode("div", _hoisted_174, [
                                          _createElementVNode("div", null, [
                                            _createElementVNode("strong", null, _toDisplayString(_ctx.t('model.policyTitle')), 1 /* TEXT */),
                                            _createElementVNode("small", null, _toDisplayString(_ctx.t('model.policyCopy')), 1 /* TEXT */)
                                          ]),
                                          _createElementVNode("label", _hoisted_175, [
                                            _createElementVNode("input", {
                                              type: "checkbox",
                                              checked: _ctx.modelPolicyDraft(p.id).enabled,
                                              onChange: $event => (_ctx.setModelPolicyEnabled(p.id, $event.target.checked))
                                            }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_176),
                                            _createTextVNode(" " + _toDisplayString(_ctx.t('model.policyEnabled')), 1 /* TEXT */)
                                          ])
                                        ]),
                                        _createElementVNode("details", _hoisted_177, [
                                          _createElementVNode("summary", null, [
                                            _createElementVNode("span", _hoisted_178, [
                                              _createElementVNode("strong", null, _toDisplayString(_ctx.t('model.chooseModels')), 1 /* TEXT */),
                                              _createElementVNode("small", null, _toDisplayString(_ctx.t('model.selectedCount', { selected: _ctx.modelPolicyDraft(p.id).models.length, total: _ctx.providerModelPolicyOptions(p.id).length })), 1 /* TEXT */)
                                            ])
                                          ]),
                                          _createElementVNode("div", _hoisted_179, [
                                            _createElementVNode("div", _hoisted_180, [
                                              _createElementVNode("input", {
                                                value: _ctx.modelPolicySearch[p.id] || '',
                                                type: "search",
                                                placeholder: _ctx.t('model.search'),
                                                onInput: $event => (_ctx.modelPolicySearch[p.id] = $event.target.value),
                                                onKeydown: _cache[54] || (_cache[54] = _withKeys(_withModifiers(() => {}, ["prevent"]), ["enter"]))
                                              }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_181),
                                              _createElementVNode("button", {
                                                class: "ghost",
                                                type: "button",
                                                onClick: $event => (_ctx.selectProviderModels(p.id, 'all'))
                                              }, _toDisplayString(_ctx.t('model.selectAll')), 9 /* TEXT, PROPS */, _hoisted_182),
                                              _createElementVNode("button", {
                                                class: "ghost flagship-action",
                                                type: "button",
                                                onClick: $event => (_ctx.selectProviderModels(p.id, 'flagship'))
                                              }, _toDisplayString(_ctx.t('model.selectFlagship')), 9 /* TEXT, PROPS */, _hoisted_183),
                                              _createElementVNode("button", {
                                                class: "ghost",
                                                type: "button",
                                                onClick: $event => (_ctx.selectProviderModels(p.id, 'clear'))
                                              }, _toDisplayString(_ctx.t('model.clearSelection')), 9 /* TEXT, PROPS */, _hoisted_184)
                                            ]),
                                            _createElementVNode("div", _hoisted_185, [
                                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.filteredProviderModelPolicyOptions(p.id), (model) => {
                                                return (_openBlock(), _createElementBlock("label", {
                                                  key: model,
                                                  class: "model-policy-item"
                                                }, [
                                                  _createElementVNode("input", {
                                                    type: "checkbox",
                                                    checked: _ctx.modelPolicySelected(p.id, model),
                                                    onChange: $event => (_ctx.setProviderModelSelected(p.id, model, $event.target.checked))
                                                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_186),
                                                  _createElementVNode("code", {
                                                    class: _normalizeClass({ 'flagship-option': _ctx.isFlagshipModel(model) })
                                                  }, _toDisplayString(_ctx.modelOptionLabel(model)), 3 /* TEXT, CLASS */)
                                                ]))
                                              }), 128 /* KEYED_FRAGMENT */)),
                                              (!_ctx.filteredProviderModelPolicyOptions(p.id).length)
                                                ? (_openBlock(), _createElementBlock("small", _hoisted_187, _toDisplayString(_ctx.t('model.noMatches')), 1 /* TEXT */))
                                                : _createCommentVNode("v-if", true)
                                            ])
                                          ])
                                        ]),
                                        (_ctx.modelPolicyDraft(p.id).enabled && !_ctx.modelPolicyDraft(p.id).models.length)
                                          ? (_openBlock(), _createElementBlock("small", _hoisted_188, _toDisplayString(_ctx.t('model.emptyPolicyWarning')), 1 /* TEXT */))
                                          : _createCommentVNode("v-if", true),
                                        _createElementVNode("div", _hoisted_189, [
                                          _createElementVNode("small", null, _toDisplayString(_ctx.modelPolicyDraft(p.id).enabled ? _ctx.t('model.policyActiveHint') : _ctx.t('model.policyInactiveHint')), 1 /* TEXT */),
                                          _createElementVNode("button", {
                                            type: "button",
                                            disabled: !_ctx.modelPolicyDraft(p.id).dirty || _ctx.modelPolicySavingProviderId === p.id,
                                            onClick: $event => (_ctx.saveProviderModelPolicy(p))
                                          }, _toDisplayString(_ctx.modelPolicySavingProviderId === p.id ? _ctx.t('action.saving') : _ctx.t('action.saveModelPolicy')), 9 /* TEXT, PROPS */, _hoisted_190)
                                        ])
                                      ]))
                                    : _createCommentVNode("v-if", true)
                                ]),
                                _createElementVNode("div", _hoisted_191, [
                                  _createElementVNode("button", {
                                    class: "ghost",
                                    type: "button",
                                    "data-testid": "cancel-key",
                                    onClick: _cache[55] || (_cache[55] = (...args) => (_ctx.cancelKeyForm && _ctx.cancelKeyForm(...args)))
                                  }, _toDisplayString(_ctx.t('action.cancel')), 1 /* TEXT */),
                                  _createElementVNode("button", {
                                    type: "submit",
                                    disabled: _ctx.actionBusy
                                  }, _toDisplayString(_ctx.t('action.updateKey')), 9 /* TEXT, PROPS */, _hoisted_192)
                                ])
                              ], 32 /* NEED_HYDRATION */))
                            : _createCommentVNode("v-if", true),
                          _createElementVNode("div", _hoisted_193, [
                            _createElementVNode("button", {
                              class: "ghost",
                              type: "button",
                              onClick: $event => (_ctx.testKey(k)),
                              disabled: _ctx.testingKeyId === k.id
                            }, _toDisplayString(_ctx.testingKeyId === k.id ? _ctx.t('action.testing') : _ctx.t('action.test')), 9 /* TEXT, PROPS */, _hoisted_194),
                            (_ctx.keyTestResults[k.id])
                              ? (_openBlock(), _createElementBlock("span", {
                                  key: 0,
                                  class: _normalizeClass(['pill', _ctx.testStatusClass(_ctx.keyTestResults[k.id])])
                                }, _toDisplayString(_ctx.testConnectionText(_ctx.keyTestResults[k.id])), 3 /* TEXT, CLASS */))
                              : _createCommentVNode("v-if", true),
                            (_ctx.keyTestResults[k.id])
                              ? (_openBlock(), _createElementBlock("div", {
                                  key: 1,
                                  class: _normalizeClass(['test-metrics', _ctx.testStatusClass(_ctx.keyTestResults[k.id])])
                                }, [
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('test.http')) + " " + _toDisplayString(_ctx.keyTestResults[k.id].statusCode || '-'), 1 /* TEXT */),
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('test.latency')) + " " + _toDisplayString(_ctx.keyTestResults[k.id].latencyMs || 0) + "ms", 1 /* TEXT */),
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('test.models')) + " " + _toDisplayString(_ctx.keyTestResults[k.id].modelCount ?? '-'), 1 /* TEXT */),
                                  _createElementVNode("span", null, _toDisplayString(_ctx.t('test.tokens')) + " " + _toDisplayString(_ctx.tokenUsageText(_ctx.keyTestResults[k.id])), 1 /* TEXT */),
                                  (_ctx.keyTestResults[k.id].capabilities?.length)
                                    ? (_openBlock(), _createElementBlock("span", _hoisted_195, _toDisplayString(_ctx.t('test.capabilities')) + " " + _toDisplayString(_ctx.capabilitiesText(_ctx.keyTestResults[k.id])), 1 /* TEXT */))
                                    : _createCommentVNode("v-if", true)
                                ], 2 /* CLASS */))
                              : _createCommentVNode("v-if", true),
                            (_ctx.testErrorText(_ctx.keyTestResults[k.id]))
                              ? (_openBlock(), _createElementBlock("small", _hoisted_196, _toDisplayString(_ctx.testErrorText(_ctx.keyTestResults[k.id])), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_197, [
                            _createElementVNode("button", {
                              class: "ghost",
                              type: "button",
                              onClick: $event => (_ctx.editKey(k))
                            }, _toDisplayString(_ctx.t('action.editKey')), 9 /* TEXT, PROPS */, _hoisted_198),
                            _createElementVNode("button", {
                              class: "ghost",
                              type: "button",
                              onClick: $event => (_ctx.preferKey(k))
                            }, _toDisplayString(_ctx.t('action.prefer')), 9 /* TEXT, PROPS */, _hoisted_199),
                            _createElementVNode("button", {
                              class: "ghost",
                              type: "button",
                              onClick: $event => (_ctx.resetKey(k))
                            }, _toDisplayString(_ctx.t('action.reset')), 9 /* TEXT, PROPS */, _hoisted_200),
                            _createElementVNode("button", {
                              class: "ghost",
                              type: "button",
                              onClick: $event => (_ctx.toggleKey(k))
                            }, _toDisplayString(k.enabled ? _ctx.t('action.disable') : _ctx.t('action.enable')), 9 /* TEXT, PROPS */, _hoisted_201),
                            _createElementVNode("button", {
                              class: "danger",
                              type: "button",
                              onClick: $event => (_ctx.deleteKey(k))
                            }, _toDisplayString(_ctx.t('action.delete')), 9 /* TEXT, PROPS */, _hoisted_202)
                          ])
                        ]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]))
                  : (_openBlock(), _createElementBlock("div", _hoisted_203, [
                      _createElementVNode("strong", null, _toDisplayString(_ctx.t('empty.keys')), 1 /* TEXT */),
                      _createElementVNode("small", null, _toDisplayString(_ctx.t('empty.keysHint')), 1 /* TEXT */),
                      _createElementVNode("button", {
                        type: "button",
                        onClick: $event => (_ctx.openKeyForm(p))
                      }, _toDisplayString(_ctx.t('action.addKey')), 9 /* TEXT, PROPS */, _hoisted_204)
                    ]))
              ]))
            }), 128 /* KEYED_FRAGMENT */)),
            (!_ctx.providers.length)
              ? (_openBlock(), _createElementBlock("div", _hoisted_205, [
                  _createElementVNode("strong", null, _toDisplayString(_ctx.t('empty.providers')), 1 /* TEXT */),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('empty.providersHint')), 1 /* TEXT */),
                  _createElementVNode("button", {
                    type: "button",
                    onClick: _cache[57] || (_cache[57] = (...args) => (_ctx.openProviderForm && _ctx.openProviderForm(...args)))
                  }, _toDisplayString(_ctx.t('action.addProvider')), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true)
          ]),
          _createElementVNode("div", _hoisted_206, [
            _createElementVNode("div", null, [
              _createElementVNode("h2", null, _toDisplayString(_ctx.t('provider.balanceTitle')), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('empty.balancesHint')), 1 /* TEXT */)
            ]),
            _createElementVNode("button", {
              class: "ghost",
              type: "button",
              onClick: _cache[58] || (_cache[58] = (...args) => (_ctx.refreshBalances && _ctx.refreshBalances(...args))),
              disabled: _ctx.balanceRefreshing
            }, _toDisplayString(_ctx.balanceRefreshing ? _ctx.t('action.refreshingBalance') : _ctx.t('action.refreshBalance')), 9 /* TEXT, PROPS */, _hoisted_207)
          ]),
          (_ctx.balanceResults.length)
            ? (_openBlock(), _createElementBlock("div", _hoisted_208, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.balanceResults, (result) => {
                  return (_openBlock(), _createElementBlock("div", {
                    key: result.providerId + ':' + result.keyId,
                    class: "compact-row"
                  }, [
                    _createElementVNode("div", _hoisted_209, [
                      _createElementVNode("strong", null, _toDisplayString(_ctx.providerDisplayName(result.providerId)) + " · " + _toDisplayString(_ctx.keyDisplayName(result.keyId)), 1 /* TEXT */),
                      (_ctx.hasDistinctProviderName(result.providerId) || _ctx.hasDistinctKeyName(result.keyId))
                        ? (_openBlock(), _createElementBlock("small", {
                            key: 0,
                            class: "entity-id",
                            title: `${result.providerId} · ${result.keyId || '-'}`
                          }, _toDisplayString(result.providerId) + " · " + _toDisplayString(result.keyId || '-'), 9 /* TEXT, PROPS */, _hoisted_210))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("small", null, _toDisplayString(result.error || result.status), 1 /* TEXT */)
                    ]),
                    _createElementVNode("span", {
                      class: _normalizeClass(['pill', _ctx.resultStatusClass(result.status)])
                    }, _toDisplayString(result.status), 3 /* TEXT, CLASS */)
                  ]))
                }), 128 /* KEYED_FRAGMENT */))
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_211, [
            _createElementVNode("table", null, [
              _createElementVNode("thead", null, [
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.provider')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.key')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.balance')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.status')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.error')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.updated')), 1 /* TEXT */)
                ])
              ]),
              _createElementVNode("tbody", null, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.balances, (b) => {
                  return (_openBlock(), _createElementBlock("tr", {
                    key: b.providerId + ':' + b.keyId
                  }, [
                    _createElementVNode("td", null, [
                      _createElementVNode("div", _hoisted_212, [
                        _createElementVNode("strong", null, _toDisplayString(_ctx.providerDisplayName(b.providerId)), 1 /* TEXT */),
                        (_ctx.hasDistinctProviderName(b.providerId))
                          ? (_openBlock(), _createElementBlock("code", {
                              key: 0,
                              class: "entity-id",
                              title: b.providerId
                            }, _toDisplayString(b.providerId), 9 /* TEXT, PROPS */, _hoisted_213))
                          : _createCommentVNode("v-if", true)
                      ])
                    ]),
                    _createElementVNode("td", null, [
                      _createElementVNode("div", _hoisted_214, [
                        _createElementVNode("strong", null, _toDisplayString(_ctx.keyDisplayName(b.keyId)), 1 /* TEXT */),
                        (_ctx.hasDistinctKeyName(b.keyId))
                          ? (_openBlock(), _createElementBlock("code", {
                              key: 0,
                              class: "entity-id",
                              title: b.keyId
                            }, _toDisplayString(b.keyId), 9 /* TEXT, PROPS */, _hoisted_215))
                          : _createCommentVNode("v-if", true)
                      ])
                    ]),
                    _createElementVNode("td", {
                      class: _normalizeClass(_ctx.balanceValueClass(b))
                    }, _toDisplayString(_ctx.displayBalanceValue(b)), 3 /* TEXT, CLASS */),
                    _createElementVNode("td", null, [
                      _createElementVNode("span", {
                        class: _normalizeClass(['pill', _ctx.balanceStatusClass(b)])
                      }, _toDisplayString(_ctx.balanceStatusText(b.status)), 3 /* TEXT, CLASS */)
                    ]),
                    _createElementVNode("td", null, _toDisplayString(b.error || '-'), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(_ctx.formatGatewayTime(b.refreshedAt || b.updatedAt)), 1 /* TEXT */)
                  ]))
                }), 128 /* KEYED_FRAGMENT */)),
                (!_ctx.balances.length)
                  ? (_openBlock(), _createElementBlock("tr", _hoisted_216, [
                      _createElementVNode("td", _hoisted_217, [
                        _createElementVNode("div", _hoisted_218, [
                          _createElementVNode("strong", null, _toDisplayString(_ctx.t('empty.balances')), 1 /* TEXT */),
                          _createElementVNode("small", null, _toDisplayString(_ctx.t('empty.balancesHint')), 1 /* TEXT */)
                        ])
                      ])
                    ]))
                  : _createCommentVNode("v-if", true)
              ])
            ])
          ])
        ])
      ], 512 /* NEED_PATCH */), [
        [_vShow, _ctx.activeSection === 'providers']
      ]),
      _withDirectives(_createElementVNode("section", _hoisted_219, [
        _createElementVNode("article", _hoisted_220, [
          _createElementVNode("div", _hoisted_221, [
            _createElementVNode("div", null, [
              _createElementVNode("h2", null, _toDisplayString(_ctx.t('modelRouting.title')), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('modelRouting.copy')), 1 /* TEXT */)
            ]),
            _createElementVNode("button", {
              type: "button",
              onClick: _cache[59] || (_cache[59] = $event => (_ctx.openModelRouteForm()))
            }, _toDisplayString(_ctx.t('action.addModelRoute')), 1 /* TEXT */)
          ]),
          (_ctx.modelRouteFormOpen)
            ? (_openBlock(), _createElementBlock("form", {
                key: 0,
                class: "model-route-editor",
                "data-testid": "model-route-form",
                onSubmit: _cache[65] || (_cache[65] = _withModifiers((...args) => (_ctx.saveModelRoute && _ctx.saveModelRoute(...args)), ["prevent"]))
              }, [
                _createElementVNode("div", _hoisted_222, [
                  _createElementVNode("div", null, [
                    _createElementVNode("strong", null, _toDisplayString(_ctx.t(_ctx.modelRouteForm.editingId ? 'modelRouting.editTitle' : 'modelRouting.createTitle')), 1 /* TEXT */),
                    _createElementVNode("small", null, _toDisplayString(_ctx.t('modelRouting.orderRule')), 1 /* TEXT */)
                  ]),
                  _createElementVNode("label", _hoisted_223, [
                    _withDirectives(_createElementVNode("input", {
                      "onUpdate:modelValue": _cache[60] || (_cache[60] = $event => ((_ctx.modelRouteForm.enabled) = $event)),
                      type: "checkbox"
                    }, null, 512 /* NEED_PATCH */), [
                      [_vModelCheckbox, _ctx.modelRouteForm.enabled]
                    ]),
                    _createTextVNode(" " + _toDisplayString(_ctx.t('status.enabled')), 1 /* TEXT */)
                  ])
                ]),
                (_ctx.formError)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_224, _toDisplayString(_ctx.formError), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("div", _hoisted_225, [
                  _createElementVNode("label", null, [
                    _createElementVNode("span", null, _toDisplayString(_ctx.t('modelRouting.publicModel')), 1 /* TEXT */),
                    _withDirectives(_createElementVNode("input", {
                      "onUpdate:modelValue": _cache[61] || (_cache[61] = $event => ((_ctx.modelRouteForm.id) = $event)),
                      disabled: !!_ctx.modelRouteForm.editingId,
                      maxlength: "512",
                      required: ""
                    }, null, 8 /* PROPS */, _hoisted_226), [
                      [
                        _vModelText,
                        _ctx.modelRouteForm.id,
                        void 0,
                        { trim: true }
                      ]
                    ])
                  ]),
                  _createElementVNode("label", null, [
                    _createElementVNode("span", null, _toDisplayString(_ctx.t('table.name')), 1 /* TEXT */),
                    _withDirectives(_createElementVNode("input", {
                      "onUpdate:modelValue": _cache[62] || (_cache[62] = $event => ((_ctx.modelRouteForm.name) = $event)),
                      maxlength: "256"
                    }, null, 512 /* NEED_PATCH */), [
                      [
                        _vModelText,
                        _ctx.modelRouteForm.name,
                        void 0,
                        { trim: true }
                      ]
                    ])
                  ])
                ]),
                _createElementVNode("div", _hoisted_227, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.modelRouteForm.models, (routeModel, modelIndex) => {
                    return (_openBlock(), _createElementBlock("div", {
                      key: modelIndex,
                      class: "route-model-row"
                    }, [
                      _createElementVNode("div", _hoisted_228, [
                        _createElementVNode("span", _hoisted_229, _toDisplayString(String(modelIndex + 1).padStart(2, '0')), 1 /* TEXT */),
                        _createElementVNode("label", null, [
                          _createElementVNode("span", null, _toDisplayString(_ctx.t('modelRouting.fallbackModel')), 1 /* TEXT */),
                          _withDirectives(_createElementVNode("input", {
                            "onUpdate:modelValue": $event => ((routeModel.name) = $event),
                            maxlength: "512",
                            required: ""
                          }, null, 8 /* PROPS */, _hoisted_230), [
                            [
                              _vModelText,
                              routeModel.name,
                              void 0,
                              { trim: true }
                            ]
                          ])
                        ]),
                        _createElementVNode("label", _hoisted_231, [
                          _createElementVNode("span", null, _toDisplayString(_ctx.t('table.priority')), 1 /* TEXT */),
                          _withDirectives(_createElementVNode("input", {
                            "onUpdate:modelValue": $event => ((routeModel.priority) = $event),
                            type: "number",
                            min: "0",
                            max: "1000"
                          }, null, 8 /* PROPS */, _hoisted_232), [
                            [
                              _vModelText,
                              routeModel.priority,
                              void 0,
                              { number: true }
                            ]
                          ])
                        ]),
                        _createElementVNode("label", _hoisted_233, [
                          _withDirectives(_createElementVNode("input", {
                            "onUpdate:modelValue": $event => ((routeModel.enabled) = $event),
                            type: "checkbox"
                          }, null, 8 /* PROPS */, _hoisted_234), [
                            [_vModelCheckbox, routeModel.enabled]
                          ]),
                          _createTextVNode(" " + _toDisplayString(_ctx.t('status.enabled')), 1 /* TEXT */)
                        ]),
                        _createElementVNode("button", {
                          class: "icon-button danger",
                          type: "button",
                          "aria-label": _ctx.t('action.removeModel'),
                          title: _ctx.t('action.removeModel'),
                          onClick: $event => (_ctx.removeRouteModel(modelIndex))
                        }, "×", 8 /* PROPS */, _hoisted_235)
                      ]),
                      _createElementVNode("div", _hoisted_236, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(routeModel.targets, (target, targetIndex) => {
                          return (_openBlock(), _createElementBlock("div", {
                            key: targetIndex,
                            class: "route-target-row"
                          }, [
                            _cache[130] || (_cache[130] = _createElementVNode("span", {
                              class: "target-branch",
                              "aria-hidden": "true"
                            }, null, -1 /* CACHED */)),
                            _withDirectives(_createElementVNode("select", {
                              "onUpdate:modelValue": $event => ((target.providerId) = $event),
                              "aria-label": _ctx.t('table.provider'),
                              required: ""
                            }, [
                              _createElementVNode("option", _hoisted_238, _toDisplayString(_ctx.t('placeholder.selectProvider')), 1 /* TEXT */),
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providers, (provider) => {
                                return (_openBlock(), _createElementBlock("option", {
                                  key: provider.id,
                                  value: provider.id,
                                  disabled: _ctx.routeProviderSelected(modelIndex, targetIndex, provider.id)
                                }, _toDisplayString(provider.name) + " · P" + _toDisplayString(provider.priority), 9 /* TEXT, PROPS */, _hoisted_239))
                              }), 128 /* KEYED_FRAGMENT */))
                            ], 8 /* PROPS */, _hoisted_237), [
                              [_vModelSelect, target.providerId]
                            ]),
                            _withDirectives(_createElementVNode("input", {
                              "onUpdate:modelValue": $event => ((target.upstreamModel) = $event),
                              list: `route-models-${modelIndex}-${targetIndex}`,
                              "aria-label": _ctx.t('modelRouting.upstreamModel'),
                              placeholder: _ctx.t('modelRouting.upstreamModel'),
                              maxlength: "512",
                              required: ""
                            }, null, 8 /* PROPS */, _hoisted_240), [
                              [
                                _vModelText,
                                target.upstreamModel,
                                void 0,
                                { trim: true }
                              ]
                            ]),
                            _createElementVNode("datalist", {
                              id: `route-models-${modelIndex}-${targetIndex}`
                            }, [
                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providerModelOptions(target.providerId), (model) => {
                                return (_openBlock(), _createElementBlock("option", {
                                  key: model,
                                  value: model
                                }, null, 8 /* PROPS */, _hoisted_242))
                              }), 128 /* KEYED_FRAGMENT */))
                            ], 8 /* PROPS */, _hoisted_241),
                            _createElementVNode("label", _hoisted_243, [
                              _withDirectives(_createElementVNode("input", {
                                "onUpdate:modelValue": $event => ((target.enabled) = $event),
                                type: "checkbox"
                              }, null, 8 /* PROPS */, _hoisted_244), [
                                [_vModelCheckbox, target.enabled]
                              ]),
                              _createTextVNode(" " + _toDisplayString(_ctx.t('status.enabled')), 1 /* TEXT */)
                            ]),
                            _createElementVNode("button", {
                              class: "icon-button ghost",
                              type: "button",
                              "aria-label": _ctx.t('action.removeTarget'),
                              title: _ctx.t('action.removeTarget'),
                              onClick: $event => (_ctx.removeRouteTarget(modelIndex, targetIndex))
                            }, "×", 8 /* PROPS */, _hoisted_245)
                          ]))
                        }), 128 /* KEYED_FRAGMENT */)),
                        _createElementVNode("button", {
                          class: "ghost add-target-button",
                          type: "button",
                          onClick: $event => (_ctx.addRouteTarget(modelIndex))
                        }, "+ " + _toDisplayString(_ctx.t('action.addTarget')), 9 /* TEXT, PROPS */, _hoisted_246)
                      ])
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ]),
                _createElementVNode("button", {
                  class: "ghost add-route-model-button",
                  type: "button",
                  onClick: _cache[63] || (_cache[63] = (...args) => (_ctx.addRouteModel && _ctx.addRouteModel(...args)))
                }, "+ " + _toDisplayString(_ctx.t('action.addFallbackModel')), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_247, [
                  _createElementVNode("button", {
                    class: "ghost",
                    type: "button",
                    onClick: _cache[64] || (_cache[64] = (...args) => (_ctx.cancelModelRouteForm && _ctx.cancelModelRouteForm(...args)))
                  }, _toDisplayString(_ctx.t('action.cancel')), 1 /* TEXT */),
                  _createElementVNode("button", {
                    type: "submit",
                    disabled: _ctx.actionBusy
                  }, _toDisplayString(_ctx.t('action.saveModelRoute')), 9 /* TEXT, PROPS */, _hoisted_248)
                ])
              ], 32 /* NEED_HYDRATION */))
            : _createCommentVNode("v-if", true),
          (_ctx.modelRoutes.length)
            ? (_openBlock(), _createElementBlock("div", _hoisted_249, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.modelRoutes, (route) => {
                  return (_openBlock(), _createElementBlock("article", {
                    key: route.id,
                    class: "model-route-item"
                  }, [
                    _createElementVNode("div", _hoisted_250, [
                      _createElementVNode("div", null, [
                        _createElementVNode("div", _hoisted_251, [
                          _createElementVNode("code", null, _toDisplayString(route.id), 1 /* TEXT */),
                          _createElementVNode("span", {
                            class: _normalizeClass(['pill', route.enabled ? 'ok' : 'bad'])
                          }, _toDisplayString(route.enabled ? _ctx.t('status.enabled') : _ctx.t('status.disabled')), 3 /* TEXT, CLASS */)
                        ]),
                        _createElementVNode("h3", null, _toDisplayString(route.name || route.id), 1 /* TEXT */)
                      ]),
                      _createElementVNode("div", _hoisted_252, [
                        _createElementVNode("button", {
                          class: "ghost",
                          type: "button",
                          onClick: $event => (_ctx.openModelRouteForm(route))
                        }, _toDisplayString(_ctx.t('action.edit')), 9 /* TEXT, PROPS */, _hoisted_253),
                        _createElementVNode("button", {
                          class: "ghost",
                          type: "button",
                          onClick: $event => (_ctx.toggleModelRoute(route))
                        }, _toDisplayString(route.enabled ? _ctx.t('action.disable') : _ctx.t('action.enable')), 9 /* TEXT, PROPS */, _hoisted_254),
                        _createElementVNode("button", {
                          class: "danger",
                          type: "button",
                          onClick: $event => (_ctx.deleteModelRoute(route))
                        }, _toDisplayString(_ctx.t('action.delete')), 9 /* TEXT, PROPS */, _hoisted_255)
                      ])
                    ]),
                    _createElementVNode("div", _hoisted_256, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(route.models, (routeModel, modelIndex) => {
                        return (_openBlock(), _createElementBlock("div", {
                          key: routeModel.name,
                          class: _normalizeClass(['route-ladder-step', {disabled: !routeModel.enabled}])
                        }, [
                          _createElementVNode("span", _hoisted_257, _toDisplayString(String(modelIndex + 1).padStart(2, '0')), 1 /* TEXT */),
                          _createElementVNode("div", _hoisted_258, [
                            _createElementVNode("strong", null, _toDisplayString(routeModel.name), 1 /* TEXT */),
                            _createElementVNode("small", null, _toDisplayString(_ctx.t('table.priority')) + " " + _toDisplayString(routeModel.priority), 1 /* TEXT */)
                          ]),
                          _createElementVNode("div", _hoisted_259, [
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(routeModel.targets, (target) => {
                              return (_openBlock(), _createElementBlock("span", {
                                key: target.providerId + ':' + target.upstreamModel,
                                class: _normalizeClass(['route-target-chip', {disabled: !target.enabled}])
                              }, [
                                _createElementVNode("strong", null, _toDisplayString(_ctx.providerDisplayName(target.providerId)), 1 /* TEXT */),
                                _createElementVNode("code", null, _toDisplayString(target.upstreamModel), 1 /* TEXT */),
                                (_ctx.modelProviderCooling(target.providerId, target.upstreamModel))
                                  ? (_openBlock(), _createElementBlock("small", _hoisted_260, _toDisplayString(_ctx.t('modelRouting.providerCooling')), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true),
                                (_ctx.modelCoolingCount(target.providerId, target.upstreamModel))
                                  ? (_openBlock(), _createElementBlock("small", _hoisted_261, _toDisplayString(_ctx.t('modelRouting.coolingKeys', { count: _ctx.modelCoolingCount(target.providerId, target.upstreamModel) })), 1 /* TEXT */))
                                  : _createCommentVNode("v-if", true),
                                (_ctx.modelHasFailureState(target.providerId, target.upstreamModel))
                                  ? (_openBlock(), _createElementBlock("button", {
                                      key: 2,
                                      class: "route-state-reset",
                                      type: "button",
                                      title: _ctx.t('modelRouting.resetHealth'),
                                      onClick: $event => (_ctx.resetModelState(target.providerId, target.upstreamModel))
                                    }, _toDisplayString(_ctx.t('action.reset')), 9 /* TEXT, PROPS */, _hoisted_262))
                                  : _createCommentVNode("v-if", true)
                              ], 2 /* CLASS */))
                            }), 128 /* KEYED_FRAGMENT */))
                          ])
                        ], 2 /* CLASS */))
                      }), 128 /* KEYED_FRAGMENT */))
                    ])
                  ]))
                }), 128 /* KEYED_FRAGMENT */))
              ]))
            : (!_ctx.modelRouteFormOpen)
              ? (_openBlock(), _createElementBlock("div", _hoisted_263, [
                  _createElementVNode("strong", null, _toDisplayString(_ctx.t('modelRouting.empty')), 1 /* TEXT */),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('modelRouting.emptyCopy')), 1 /* TEXT */),
                  _createElementVNode("button", {
                    type: "button",
                    onClick: _cache[66] || (_cache[66] = $event => (_ctx.openModelRouteForm()))
                  }, _toDisplayString(_ctx.t('action.addModelRoute')), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true)
        ])
      ], 512 /* NEED_PATCH */), [
        [_vShow, _ctx.activeSection === 'model-routing']
      ]),
      _withDirectives(_createElementVNode("section", _hoisted_264, [
        _createElementVNode("article", _hoisted_265, [
          _createElementVNode("div", _hoisted_266, [
            _createElementVNode("strong", null, _toDisplayString(_ctx.t('keys.title')), 1 /* TEXT */),
            _createElementVNode("span", null, _toDisplayString(_ctx.t('keys.copy')), 1 /* TEXT */)
          ]),
          _createElementVNode("form", {
            class: "form-grid gateway-key-form",
            onSubmit: _cache[68] || (_cache[68] = _withModifiers((...args) => (_ctx.createGatewayKey && _ctx.createGatewayKey(...args)), ["prevent"]))
          }, [
            _withDirectives(_createElementVNode("input", {
              "onUpdate:modelValue": _cache[67] || (_cache[67] = $event => ((_ctx.gatewayKeyForm.name) = $event)),
              placeholder: _ctx.t('placeholder.gatewayKeyName')
            }, null, 8 /* PROPS */, _hoisted_267), [
              [
                _vModelText,
                _ctx.gatewayKeyForm.name,
                void 0,
                { trim: true }
              ]
            ]),
            _createElementVNode("div", _hoisted_268, [
              _createElementVNode("button", {
                type: "submit",
                disabled: _ctx.actionBusy
              }, _toDisplayString(_ctx.t('action.addGatewayKey')), 9 /* TEXT, PROPS */, _hoisted_269)
            ])
          ], 32 /* NEED_HYDRATION */),
          (_ctx.createdGatewayKey?.plaintext)
            ? (_openBlock(), _createElementBlock("div", _hoisted_270, [
                _createElementVNode("strong", null, _toDisplayString(_ctx.t(_ctx.createdGatewayKey.event === 'rotated' ? 'gateway.rotatedTitle' : 'gateway.createdTitle')), 1 /* TEXT */),
                _createElementVNode("span", null, _toDisplayString(_ctx.t(_ctx.createdGatewayKey.event === 'rotated' ? 'gateway.rotatedCopy' : 'gateway.createdCopy')), 1 /* TEXT */),
                _createElementVNode("code", _hoisted_271, _toDisplayString(_ctx.createdGatewayKey.plaintext), 1 /* TEXT */),
                _createElementVNode("button", {
                  type: "button",
                  class: _normalizeClass(_ctx.copyButtonClass('createdGatewayKey')),
                  onClick: _cache[69] || (_cache[69] = $event => (_ctx.copyText(_ctx.createdGatewayKey.plaintext, 'createdGatewayKey')))
                }, _toDisplayString(_ctx.copyButtonText('createdGatewayKey')), 3 /* TEXT, CLASS */),
                _createElementVNode("button", {
                  class: "ghost",
                  type: "button",
                  onClick: _cache[70] || (_cache[70] = (...args) => (_ctx.openSetup && _ctx.openSetup(...args)))
                }, _toDisplayString(_ctx.t('action.useInSetup')), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_272, [
            _createElementVNode("strong", null, _toDisplayString(_ctx.t('gateway.compatTitle')), 1 /* TEXT */),
            _createElementVNode("span", null, _toDisplayString(_ctx.t('gateway.compatCopy')), 1 /* TEXT */)
          ]),
          (!_ctx.gatewayKeys.length)
            ? (_openBlock(), _createElementBlock("div", _hoisted_273, [
                _createElementVNode("strong", null, _toDisplayString(_ctx.t('nav.keys')), 1 /* TEXT */),
                _createElementVNode("small", null, _toDisplayString(_ctx.t('keys.copy')), 1 /* TEXT */)
              ]))
            : (_openBlock(), _createElementBlock("div", _hoisted_274, [
                _createElementVNode("table", null, [
                  _createElementVNode("thead", null, [
                    _createElementVNode("tr", null, [
                      _cache[131] || (_cache[131] = _createElementVNode("th", null, "ID", -1 /* CACHED */)),
                      _createElementVNode("th", null, _toDisplayString(_ctx.t('table.name')), 1 /* TEXT */),
                      _cache[132] || (_cache[132] = _createElementVNode("th", null, "Key", -1 /* CACHED */)),
                      _createElementVNode("th", null, _toDisplayString(_ctx.t('table.requests')), 1 /* TEXT */),
                      _createElementVNode("th", null, _toDisplayString(_ctx.t('table.lastUsed')), 1 /* TEXT */),
                      _createElementVNode("th", null, _toDisplayString(_ctx.t('table.status')), 1 /* TEXT */),
                      _createElementVNode("th", null, _toDisplayString(_ctx.t('table.actions')), 1 /* TEXT */)
                    ])
                  ]),
                  _createElementVNode("tbody", null, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.gatewayKeys, (k) => {
                      return (_openBlock(), _createElementBlock("tr", {
                        key: k.id
                      }, [
                        _createElementVNode("td", null, [
                          _createElementVNode("code", null, _toDisplayString(k.id), 1 /* TEXT */)
                        ]),
                        _createElementVNode("td", null, _toDisplayString(k.name), 1 /* TEXT */),
                        _createElementVNode("td", null, [
                          _createElementVNode("code", _hoisted_275, _toDisplayString(k.keyHint), 1 /* TEXT */)
                        ]),
                        _createElementVNode("td", null, _toDisplayString(k.requestCount), 1 /* TEXT */),
                        _createElementVNode("td", null, _toDisplayString(_ctx.formatGatewayTime(k.lastUsedAt)), 1 /* TEXT */),
                        _createElementVNode("td", null, [
                          _createElementVNode("span", {
                            class: _normalizeClass(['pill', k.enabled ? 'ok' : 'bad'])
                          }, _toDisplayString(k.enabled ? _ctx.t('status.enabled') : _ctx.t('status.disabled')), 3 /* TEXT, CLASS */)
                        ]),
                        _createElementVNode("td", _hoisted_276, [
                          _createElementVNode("button", {
                            class: "ghost",
                            type: "button",
                            onClick: $event => (_ctx.toggleGatewayKey(k))
                          }, _toDisplayString(k.enabled ? _ctx.t('action.disable') : _ctx.t('action.enable')), 9 /* TEXT, PROPS */, _hoisted_277),
                          _createElementVNode("button", {
                            class: "ghost",
                            type: "button",
                            onClick: $event => (_ctx.rotateGatewayKey(k))
                          }, _toDisplayString(_ctx.t('action.rotate')), 9 /* TEXT, PROPS */, _hoisted_278),
                          _createElementVNode("button", {
                            class: "danger",
                            type: "button",
                            onClick: $event => (_ctx.deleteGatewayKey(k))
                          }, _toDisplayString(_ctx.t('action.delete')), 9 /* TEXT, PROPS */, _hoisted_279)
                        ])
                      ]))
                    }), 128 /* KEYED_FRAGMENT */))
                  ])
                ])
              ]))
        ])
      ], 512 /* NEED_PATCH */), [
        [_vShow, _ctx.activeSection === 'keys']
      ]),
      _withDirectives(_createElementVNode("section", _hoisted_280, [
        _createElementVNode("article", _hoisted_281, [
          _createElementVNode("form", {
            class: "form-grid routing-form",
            onSubmit: _cache[87] || (_cache[87] = _withModifiers((...args) => (_ctx.saveRouting && _ctx.saveRouting(...args)), ["prevent"]))
          }, [
            _createElementVNode("div", _hoisted_282, [
              _createElementVNode("div", _hoisted_283, [
                _createElementVNode("div", null, [
                  _createElementVNode("strong", null, _toDisplayString(_ctx.t('routing.simpleTitle')), 1 /* TEXT */),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('routing.simpleCopy')), 1 /* TEXT */)
                ])
              ]),
              _createElementVNode("div", _hoisted_284, [
                _createElementVNode("label", null, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.failureThreshold')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[71] || (_cache[71] = $event => ((_ctx.routing.failureThreshold) = $event)),
                    type: "number",
                    min: "1"
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      _ctx.routing.failureThreshold,
                      void 0,
                      { number: true }
                    ]
                  ])
                ]),
                _createElementVNode("label", null, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.cooldownSeconds')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[72] || (_cache[72] = $event => ((_ctx.routing.cooldownSeconds) = $event)),
                    type: "number",
                    min: "0"
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      _ctx.routing.cooldownSeconds,
                      void 0,
                      { number: true }
                    ]
                  ])
                ]),
                _createElementVNode("label", null, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.retryPerRequest')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[73] || (_cache[73] = $event => ((_ctx.routing.retryPerRequest) = $event)),
                    type: "number",
                    min: "1"
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      _ctx.routing.retryPerRequest,
                      void 0,
                      { number: true }
                    ]
                  ])
                ]),
                _createElementVNode("label", null, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.timeoutSeconds')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[74] || (_cache[74] = $event => ((_ctx.routing.timeoutSeconds) = $event)),
                    type: "number",
                    min: "1"
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      _ctx.routing.timeoutSeconds,
                      void 0,
                      { number: true }
                    ]
                  ])
                ]),
                _createElementVNode("label", null, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.maxConcurrentRequests')), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[75] || (_cache[75] = $event => ((_ctx.routing.maxConcurrentRequests) = $event)),
                    type: "number",
                    min: "0"
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      _ctx.routing.maxConcurrentRequests,
                      void 0,
                      { number: true }
                    ]
                  ])
                ]),
                _createElementVNode("label", _hoisted_285, [
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[76] || (_cache[76] = $event => ((_ctx.routing.streamRetryBeforeFirstByte) = $event)),
                    type: "checkbox"
                  }, null, 512 /* NEED_PATCH */), [
                    [_vModelCheckbox, _ctx.routing.streamRetryBeforeFirstByte]
                  ]),
                  _createTextVNode(" " + _toDisplayString(_ctx.t('routing.streamRetryBeforeFirstByte')), 1 /* TEXT */)
                ]),
                _createElementVNode("label", _hoisted_286, [
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[77] || (_cache[77] = $event => ((_ctx.routing.fallbackOnBusy) = $event)),
                    type: "checkbox"
                  }, null, 512 /* NEED_PATCH */), [
                    [_vModelCheckbox, _ctx.routing.fallbackOnBusy]
                  ]),
                  _createTextVNode(" " + _toDisplayString(_ctx.t('routing.fallbackOnBusy')), 1 /* TEXT */)
                ])
              ])
            ]),
            _createElementVNode("div", _hoisted_287, [
              _createElementVNode("button", {
                class: "ghost",
                type: "button",
                "aria-expanded": _ctx.routingAdvanced,
                "aria-controls": "routing-advanced",
                onClick: _cache[78] || (_cache[78] = $event => (_ctx.routingAdvanced = !_ctx.routingAdvanced))
              }, _toDisplayString(_ctx.routingAdvanced ? _ctx.t('routing.hideAdvanced') : _ctx.t('routing.showAdvanced')), 9 /* TEXT, PROPS */, _hoisted_288)
            ]),
            (_ctx.routingAdvanced)
              ? (_openBlock(), _createElementBlock("div", _hoisted_289, [
                  _createElementVNode("div", _hoisted_290, [
                    _createElementVNode("div", null, [
                      _createElementVNode("strong", null, _toDisplayString(_ctx.t('routing.advancedTitle')), 1 /* TEXT */),
                      _createElementVNode("small", null, _toDisplayString(_ctx.t('routing.advancedCopy')), 1 /* TEXT */)
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_291, [
                    _createElementVNode("label", null, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.authCooldownSeconds')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[79] || (_cache[79] = $event => ((_ctx.routing.authCooldownSeconds) = $event)),
                        type: "number",
                        min: "0"
                      }, null, 512 /* NEED_PATCH */), [
                        [
                          _vModelText,
                          _ctx.routing.authCooldownSeconds,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.streamIdleTimeoutSeconds')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[80] || (_cache[80] = $event => ((_ctx.routing.streamIdleTimeoutSeconds) = $event)),
                        type: "number",
                        min: "1"
                      }, null, 512 /* NEED_PATCH */), [
                        [
                          _vModelText,
                          _ctx.routing.streamIdleTimeoutSeconds,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.streamWriteTimeoutSeconds')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[81] || (_cache[81] = $event => ((_ctx.routing.streamWriteTimeoutSeconds) = $event)),
                        type: "number",
                        min: "1"
                      }, null, 512 /* NEED_PATCH */), [
                        [
                          _vModelText,
                          _ctx.routing.streamWriteTimeoutSeconds,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.maxConcurrentPerProvider')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[82] || (_cache[82] = $event => ((_ctx.routing.maxConcurrentPerProvider) = $event)),
                        type: "number",
                        min: "0"
                      }, null, 512 /* NEED_PATCH */), [
                        [
                          _vModelText,
                          _ctx.routing.maxConcurrentPerProvider,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.maxConcurrentPerKey')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[83] || (_cache[83] = $event => ((_ctx.routing.maxConcurrentPerKey) = $event)),
                        type: "number",
                        min: "0"
                      }, null, 512 /* NEED_PATCH */), [
                        [
                          _vModelText,
                          _ctx.routing.maxConcurrentPerKey,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    _createElementVNode("label", null, [
                      _createElementVNode("span", null, _toDisplayString(_ctx.t('routing.queueTimeoutMilliseconds')), 1 /* TEXT */),
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[84] || (_cache[84] = $event => ((_ctx.routing.queueTimeoutMilliseconds) = $event)),
                        type: "number",
                        min: "0"
                      }, null, 512 /* NEED_PATCH */), [
                        [
                          _vModelText,
                          _ctx.routing.queueTimeoutMilliseconds,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_292, [
                    _createElementVNode("strong", null, _toDisplayString(_ctx.t('routing.riskTitle')), 1 /* TEXT */),
                    _createElementVNode("small", null, _toDisplayString(_ctx.t('routing.riskCopy')), 1 /* TEXT */),
                    _createElementVNode("label", _hoisted_293, [
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[85] || (_cache[85] = $event => ((_ctx.routing.retryAmbiguousErrors) = $event)),
                        type: "checkbox"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelCheckbox, _ctx.routing.retryAmbiguousErrors]
                      ]),
                      _createTextVNode(" " + _toDisplayString(_ctx.t('routing.retryAmbiguousErrors')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("label", _hoisted_294, [
                      _withDirectives(_createElementVNode("input", {
                        "onUpdate:modelValue": _cache[86] || (_cache[86] = $event => ((_ctx.routing.allowInsecureUpstreams) = $event)),
                        type: "checkbox"
                      }, null, 512 /* NEED_PATCH */), [
                        [_vModelCheckbox, _ctx.routing.allowInsecureUpstreams]
                      ]),
                      _createTextVNode(" " + _toDisplayString(_ctx.t('routing.allowInsecureUpstreams')), 1 /* TEXT */)
                    ])
                  ])
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("div", _hoisted_295, [
              _createElementVNode("button", {
                type: "submit",
                disabled: _ctx.actionBusy
              }, _toDisplayString(_ctx.t('action.save')), 9 /* TEXT, PROPS */, _hoisted_296)
            ])
          ], 32 /* NEED_HYDRATION */),
          (_ctx.routingMessage)
            ? (_openBlock(), _createElementBlock("div", _hoisted_297, _toDisplayString(_ctx.routingMessage), 1 /* TEXT */))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_298, [
            _createElementVNode("h2", null, _toDisplayString(_ctx.t('maintenance.title')), 1 /* TEXT */),
            _createElementVNode("div", _hoisted_299, [
              _createElementVNode("button", {
                class: "ghost",
                type: "button",
                onClick: _cache[88] || (_cache[88] = (...args) => (_ctx.checkIntegrity && _ctx.checkIntegrity(...args)))
              }, _toDisplayString(_ctx.t('maintenance.checkIntegrity')), 1 /* TEXT */),
              _createElementVNode("button", {
                class: "ghost",
                type: "button",
                onClick: _cache[89] || (_cache[89] = (...args) => (_ctx.downloadBackup && _ctx.downloadBackup(...args)))
              }, _toDisplayString(_ctx.t('maintenance.downloadDatabaseBackup')), 1 /* TEXT */)
            ])
          ]),
          _createElementVNode("form", {
            class: "portable-backup-form",
            onSubmit: _cache[92] || (_cache[92] = _withModifiers((...args) => (_ctx.downloadPortableBackup && _ctx.downloadPortableBackup(...args)), ["prevent"]))
          }, [
            _createElementVNode("label", null, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('maintenance.passphrase')), 1 /* TEXT */),
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((_ctx.backupPassphrase) = $event)),
                type: "password",
                minlength: "12",
                autocomplete: "new-password",
                required: ""
              }, null, 512 /* NEED_PATCH */), [
                [_vModelText, _ctx.backupPassphrase]
              ])
            ]),
            _createElementVNode("label", null, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('maintenance.confirmPassphrase')), 1 /* TEXT */),
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[91] || (_cache[91] = $event => ((_ctx.backupPassphraseConfirm) = $event)),
                type: "password",
                minlength: "12",
                autocomplete: "new-password",
                required: ""
              }, null, 512 /* NEED_PATCH */), [
                [_vModelText, _ctx.backupPassphraseConfirm]
              ])
            ]),
            _createElementVNode("button", {
              type: "submit",
              disabled: _ctx.actionBusy
            }, _toDisplayString(_ctx.t('maintenance.downloadPortableBackup')), 9 /* TEXT, PROPS */, _hoisted_300)
          ], 32 /* NEED_HYDRATION */),
          (_ctx.maintenanceMessage)
            ? (_openBlock(), _createElementBlock("div", _hoisted_301, _toDisplayString(_ctx.maintenanceMessage), 1 /* TEXT */))
            : _createCommentVNode("v-if", true)
        ])
      ], 512 /* NEED_PATCH */), [
        [_vShow, _ctx.activeSection === 'routing']
      ]),
      _withDirectives(_createElementVNode("section", _hoisted_302, [
        _createElementVNode("article", _hoisted_303, [
          _createElementVNode("div", _hoisted_304, [
            _createElementVNode("button", {
              class: "ghost",
              type: "button",
              onClick: _cache[93] || (_cache[93] = $event => (_ctx.setActiveSection('providers')))
            }, _toDisplayString(_ctx.t('action.backProviders')), 1 /* TEXT */)
          ]),
          _createElementVNode("div", _hoisted_305, [
            _createElementVNode("strong", null, _toDisplayString(_ctx.t('setup.title')), 1 /* TEXT */),
            _createElementVNode("span", null, _toDisplayString(_ctx.t('setup.copy')), 1 /* TEXT */)
          ]),
          (_ctx.setupNeedsGatewayKey)
            ? (_openBlock(), _createElementBlock("div", _hoisted_306, [
                _createElementVNode("div", null, [
                  _createElementVNode("strong", null, _toDisplayString(_ctx.t('setup.gatewayKeyRequired')), 1 /* TEXT */),
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('setup.gatewayKeyRequiredCopy')), 1 /* TEXT */)
                ]),
                _createElementVNode("button", {
                  type: "button",
                  onClick: _cache[94] || (_cache[94] = $event => (_ctx.setActiveSection('keys')))
                }, _toDisplayString(_ctx.t('action.addGatewayKey')), 1 /* TEXT */)
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_307, [
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.setupSnippets, (value, name) => {
              return (_openBlock(), _createElementBlock("div", {
                key: name,
                class: "snippet"
              }, [
                _createElementVNode("div", _hoisted_308, [
                  _createElementVNode("h3", null, _toDisplayString(name), 1 /* TEXT */),
                  _createElementVNode("button", {
                    class: _normalizeClass(["ghost copy-chip", _ctx.copyButtonClass(`snippet:${name}`)]),
                    type: "button",
                    onClick: $event => (_ctx.copyText(typeof value === 'string' ? value : _ctx.pretty(value), `snippet:${name}`))
                  }, _toDisplayString(_ctx.copyButtonText(`snippet:${name}`)), 11 /* TEXT, CLASS, PROPS */, _hoisted_309)
                ]),
                _createElementVNode("pre", null, _toDisplayString(typeof value === 'string' ? value : _ctx.pretty(value)), 1 /* TEXT */)
              ]))
            }), 128 /* KEYED_FRAGMENT */))
          ])
        ])
      ], 512 /* NEED_PATCH */), [
        [_vShow, _ctx.activeSection === 'setup']
      ]),
      _withDirectives(_createElementVNode("section", _hoisted_310, [
        _createElementVNode("article", _hoisted_311, [
          _createElementVNode("div", _hoisted_312, [
            _withDirectives(_createElementVNode("input", {
              "onUpdate:modelValue": _cache[95] || (_cache[95] = $event => ((_ctx.logFilters.q) = $event)),
              "aria-label": _ctx.t('logs.search'),
              placeholder: _ctx.t('logs.search'),
              onKeyup: _cache[96] || (_cache[96] = _withKeys($event => (_ctx.loadLogs(0)), ["enter"]))
            }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_313), [
              [
                _vModelText,
                _ctx.logFilters.q,
                void 0,
                { trim: true }
              ]
            ]),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[97] || (_cache[97] = $event => ((_ctx.logFilters.status) = $event)),
              "aria-label": _ctx.t('table.status')
            }, [
              _createElementVNode("option", _hoisted_315, _toDisplayString(_ctx.t('logs.allStatus')), 1 /* TEXT */),
              _cache[133] || (_cache[133] = _createStaticVNode("<option value=\"200\">2xx</option><option value=\"400\">400</option><option value=\"401\">401</option><option value=\"429\">429</option><option value=\"499\">499</option><option value=\"500\">500</option><option value=\"502\">502</option><option value=\"503\">503</option>", 8))
            ], 8 /* PROPS */, _hoisted_314), [
              [_vModelSelect, _ctx.logFilters.status]
            ]),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[98] || (_cache[98] = $event => ((_ctx.logFilters.providerId) = $event)),
              "aria-label": _ctx.t('table.provider')
            }, [
              _createElementVNode("option", _hoisted_317, _toDisplayString(_ctx.t('logs.allProviders')), 1 /* TEXT */),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.providers, (provider) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: provider.id,
                  value: provider.id
                }, _toDisplayString(provider.name), 9 /* TEXT, PROPS */, _hoisted_318))
              }), 128 /* KEYED_FRAGMENT */))
            ], 8 /* PROPS */, _hoisted_316), [
              [_vModelSelect, _ctx.logFilters.providerId]
            ]),
            _withDirectives(_createElementVNode("input", {
              "onUpdate:modelValue": _cache[99] || (_cache[99] = $event => ((_ctx.logFilters.model) = $event)),
              "aria-label": _ctx.t('table.model'),
              placeholder: _ctx.t('table.model'),
              onKeyup: _cache[100] || (_cache[100] = _withKeys($event => (_ctx.loadLogs(0)), ["enter"]))
            }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_319), [
              [
                _vModelText,
                _ctx.logFilters.model,
                void 0,
                { trim: true }
              ]
            ]),
            _createElementVNode("button", {
              type: "button",
              disabled: _ctx.logsLoading,
              onClick: _cache[101] || (_cache[101] = $event => (_ctx.loadLogs(0)))
            }, _toDisplayString(_ctx.t('logs.apply')), 9 /* TEXT, PROPS */, _hoisted_320),
            _createElementVNode("button", {
              class: "ghost",
              type: "button",
              onClick: _cache[102] || (_cache[102] = (...args) => (_ctx.exportLogs && _ctx.exportLogs(...args)))
            }, _toDisplayString(_ctx.t('logs.export')), 1 /* TEXT */),
            _createElementVNode("button", {
              class: "danger",
              type: "button",
              onClick: _cache[103] || (_cache[103] = (...args) => (_ctx.clearLogs && _ctx.clearLogs(...args)))
            }, _toDisplayString(_ctx.t('logs.clear')), 1 /* TEXT */),
            _createElementVNode("label", _hoisted_321, [
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[104] || (_cache[104] = $event => ((_ctx.logsAutoRefresh) = $event)),
                type: "checkbox",
                onChange: _cache[105] || (_cache[105] = (...args) => (_ctx.syncLogsAutoRefresh && _ctx.syncLogsAutoRefresh(...args)))
              }, null, 544 /* NEED_HYDRATION, NEED_PATCH */), [
                [_vModelCheckbox, _ctx.logsAutoRefresh]
              ]),
              _createTextVNode(" " + _toDisplayString(_ctx.t('logs.autoRefresh')), 1 /* TEXT */)
            ])
          ]),
          _createElementVNode("div", _hoisted_322, [
            _createElementVNode("table", null, [
              _createElementVNode("thead", null, [
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.time')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.protocol')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.model')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.provider')), 1 /* TEXT */),
                  _cache[134] || (_cache[134] = _createElementVNode("th", null, "Key", -1 /* CACHED */)),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.status')), 1 /* TEXT */),
                  _cache[135] || (_cache[135] = _createElementVNode("th", null, "Tokens", -1 /* CACHED */)),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.latency')), 1 /* TEXT */),
                  _createElementVNode("th", null, _toDisplayString(_ctx.t('table.error')), 1 /* TEXT */)
                ])
              ]),
              _createElementVNode("tbody", null, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.logs, (log) => {
                  return (_openBlock(), _createElementBlock("tr", {
                    key: log.id
                  }, [
                    _createElementVNode("td", null, _toDisplayString(_ctx.formatGatewayTime(log.createdAt)), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(log.inboundProtocol), 1 /* TEXT */),
                    _createElementVNode("td", _hoisted_323, [
                      _createElementVNode("code", null, _toDisplayString(log.model || '-'), 1 /* TEXT */),
                      (log.upstreamModel && log.upstreamModel !== log.model)
                        ? (_openBlock(), _createElementBlock("small", _hoisted_324, _toDisplayString(log.upstreamModel), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      (log.routeId)
                        ? (_openBlock(), _createElementBlock("small", _hoisted_325, _toDisplayString(log.routeId) + " · " + _toDisplayString(log.attempts || 1) + " " + _toDisplayString(_ctx.t('logs.attempts')), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      (log.attemptTrace?.length)
                        ? (_openBlock(), _createElementBlock("details", _hoisted_326, [
                            _createElementVNode("summary", null, _toDisplayString(_ctx.t('logs.trace')) + " (" + _toDisplayString(log.attemptTrace.length) + _toDisplayString(log.traceTruncated ? '+' : '') + ")", 1 /* TEXT */),
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(log.attemptTrace, (attempt) => {
                              return (_openBlock(), _createElementBlock("div", {
                                key: attempt.sequence,
                                class: "log-attempt-row"
                              }, [
                                _createElementVNode("strong", null, "#" + _toDisplayString(attempt.sequence) + " · " + _toDisplayString(_ctx.providerDisplayName(attempt.providerId)) + " / " + _toDisplayString(_ctx.keyDisplayName(attempt.keyId)), 1 /* TEXT */),
                                _createElementVNode("code", null, _toDisplayString(attempt.upstreamModel) + " · " + _toDisplayString(_ctx.logProtocolLabel(attempt.upstreamProtocol)), 1 /* TEXT */),
                                _createElementVNode("span", null, _toDisplayString(attempt.status || '-') + " · " + _toDisplayString(attempt.latencyMs) + "ms · " + _toDisplayString(attempt.errorType || _ctx.t('dashboard.requestSuccess')), 1 /* TEXT */)
                              ]))
                            }), 128 /* KEYED_FRAGMENT */)),
                            (log.traceTruncated)
                              ? (_openBlock(), _createElementBlock("small", _hoisted_327, _toDisplayString(_ctx.t('logs.traceTruncated')), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true)
                          ]))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _createElementVNode("td", null, _toDisplayString(log.providerId || '-'), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(log.keyId || '-'), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(log.status), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(log.totalTokens || '-'), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(log.latencyMs) + "ms", 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(log.errorType || '-'), 1 /* TEXT */)
                  ]))
                }), 128 /* KEYED_FRAGMENT */))
              ])
            ])
          ]),
          _createElementVNode("div", _hoisted_328, [
            _createElementVNode("button", {
              class: "ghost",
              type: "button",
              disabled: _ctx.logPage.offset <= 0 || _ctx.logsLoading,
              onClick: _cache[106] || (_cache[106] = $event => (_ctx.loadLogs(_ctx.logPage.offset - _ctx.logPage.limit)))
            }, _toDisplayString(_ctx.t('logs.previous')), 9 /* TEXT, PROPS */, _hoisted_329),
            _createElementVNode("span", null, _toDisplayString(_ctx.logPage.total ? `${_ctx.logPage.offset + 1}-${Math.min(_ctx.logPage.offset + _ctx.logs.length, _ctx.logPage.total)} / ${_ctx.logPage.total}` : '0 / 0'), 1 /* TEXT */),
            _createElementVNode("button", {
              class: "ghost",
              type: "button",
              disabled: _ctx.logPage.offset + _ctx.logPage.limit >= _ctx.logPage.total || _ctx.logsLoading,
              onClick: _cache[107] || (_cache[107] = $event => (_ctx.loadLogs(_ctx.logPage.offset + _ctx.logPage.limit)))
            }, _toDisplayString(_ctx.t('logs.next')), 9 /* TEXT, PROPS */, _hoisted_330)
          ])
        ])
      ], 512 /* NEED_PATCH */), [
        [_vShow, _ctx.activeSection === 'logs']
      ]),
      _withDirectives(_createElementVNode("section", _hoisted_331, [
        _createElementVNode("article", _hoisted_332, [
          _createElementVNode("div", _hoisted_333, [
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[108] || (_cache[108] = $event => ((_ctx.usageFilters.range) = $event)),
              "aria-label": _ctx.t('usage.range'),
              onChange: _cache[109] || (_cache[109] = (...args) => (_ctx.applyUsageRange && _ctx.applyUsageRange(...args)))
            }, [
              _createElementVNode("option", _hoisted_335, _toDisplayString(_ctx.t('usage.today')), 1 /* TEXT */),
              _createElementVNode("option", _hoisted_336, _toDisplayString(_ctx.t('usage.yesterday')), 1 /* TEXT */),
              _createElementVNode("option", _hoisted_337, _toDisplayString(_ctx.t('usage.last7d')), 1 /* TEXT */),
              _createElementVNode("option", _hoisted_338, _toDisplayString(_ctx.t('usage.last30d')), 1 /* TEXT */),
              _createElementVNode("option", _hoisted_339, _toDisplayString(_ctx.t('usage.all')), 1 /* TEXT */),
              _createElementVNode("option", _hoisted_340, _toDisplayString(_ctx.t('usage.custom')), 1 /* TEXT */)
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_334), [
              [_vModelSelect, _ctx.usageFilters.range]
            ]),
            (_ctx.usageFilters.range === 'custom')
              ? _withDirectives((_openBlock(), _createElementBlock("input", {
                  key: 0,
                  "onUpdate:modelValue": _cache[110] || (_cache[110] = $event => ((_ctx.usageFilters.from) = $event)),
                  type: "date",
                  "aria-label": _ctx.t('usage.from')
                }, null, 8 /* PROPS */, _hoisted_341)), [
                  [_vModelText, _ctx.usageFilters.from]
                ])
              : _createCommentVNode("v-if", true),
            (_ctx.usageFilters.range === 'custom')
              ? _withDirectives((_openBlock(), _createElementBlock("input", {
                  key: 1,
                  "onUpdate:modelValue": _cache[111] || (_cache[111] = $event => ((_ctx.usageFilters.to) = $event)),
                  type: "date",
                  "aria-label": _ctx.t('usage.to')
                }, null, 8 /* PROPS */, _hoisted_342)), [
                  [_vModelText, _ctx.usageFilters.to]
                ])
              : _createCommentVNode("v-if", true),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[112] || (_cache[112] = $event => ((_ctx.usageFilters.gatewayKeyId) = $event)),
              "aria-label": _ctx.t('usage.key'),
              onChange: _cache[113] || (_cache[113] = (...args) => (_ctx.loadUsage && _ctx.loadUsage(...args)))
            }, [
              _createElementVNode("option", _hoisted_344, _toDisplayString(_ctx.t('usage.allKeys')), 1 /* TEXT */),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.gatewayKeys, (key) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: key.id,
                  value: key.id
                }, _toDisplayString(key.name || key.id), 9 /* TEXT, PROPS */, _hoisted_345))
              }), 128 /* KEYED_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_343), [
              [_vModelSelect, _ctx.usageFilters.gatewayKeyId]
            ]),
            _withDirectives(_createElementVNode("select", {
              "onUpdate:modelValue": _cache[114] || (_cache[114] = $event => ((_ctx.usageFilters.model) = $event)),
              "aria-label": _ctx.t('table.model'),
              onChange: _cache[115] || (_cache[115] = (...args) => (_ctx.loadUsage && _ctx.loadUsage(...args)))
            }, [
              _createElementVNode("option", _hoisted_347, _toDisplayString(_ctx.t('usage.allModels')), 1 /* TEXT */),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.usageReport.models, (row) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: row.model,
                  value: row.model
                }, _toDisplayString(row.model), 9 /* TEXT, PROPS */, _hoisted_348))
              }), 128 /* KEYED_FRAGMENT */))
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_346), [
              [_vModelSelect, _ctx.usageFilters.model]
            ]),
            _createElementVNode("button", {
              type: "button",
              disabled: _ctx.usageLoading,
              onClick: _cache[116] || (_cache[116] = (...args) => (_ctx.loadUsage && _ctx.loadUsage(...args)))
            }, _toDisplayString(_ctx.t('usage.refresh')), 9 /* TEXT, PROPS */, _hoisted_349)
          ]),
          _createElementVNode("div", _hoisted_350, [
            _createElementVNode("div", _hoisted_351, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('usage.totalRequests')), 1 /* TEXT */),
              _createElementVNode("strong", null, _toDisplayString(_ctx.usageReport.summary.requests), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.usageFilters.range === 'custom' ? `${_ctx.usageFilters.from || '…'} ~ ${_ctx.usageFilters.to || '…'}` : _ctx.t(`usage.rangeLabel.${_ctx.usageFilters.range}`)), 1 /* TEXT */)
            ]),
            _createElementVNode("div", _hoisted_352, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('usage.totalTokens')), 1 /* TEXT */),
              _createElementVNode("strong", null, _toDisplayString(_ctx.formatTokens(_ctx.usageReport.summary.totalTokens)), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('usage.cacheRate', { rate: _ctx.usageCacheRate })), 1 /* TEXT */)
            ]),
            _createElementVNode("div", _hoisted_353, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('usage.promptTokens')), 1 /* TEXT */),
              _createElementVNode("strong", null, _toDisplayString(_ctx.formatTokens(_ctx.usageReport.summary.promptTokens)), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('usage.promptCopy', { cached: _ctx.formatTokens(_ctx.usageReport.summary.cachedTokens) })), 1 /* TEXT */)
            ]),
            _createElementVNode("div", _hoisted_354, [
              _createElementVNode("span", null, _toDisplayString(_ctx.t('usage.completionTokens')), 1 /* TEXT */),
              _createElementVNode("strong", null, _toDisplayString(_ctx.formatTokens(_ctx.usageReport.summary.completionTokens)), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(_ctx.t('usage.reasoningCopy', { reasoning: _ctx.formatTokens(_ctx.usageReport.summary.reasoningTokens) })), 1 /* TEXT */)
            ])
          ]),
          (_ctx.usageHasData)
            ? (_openBlock(), _createElementBlock("div", _hoisted_355, [
                _createElementVNode("h3", null, _toDisplayString(_ctx.t('usage.tokenMix')), 1 /* TEXT */),
                _createElementVNode("div", {
                  class: "usage-token-bar",
                  role: "img",
                  "aria-label": _ctx.t('usage.tokenMix')
                }, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.usageSegments, (seg) => {
                    return (_openBlock(), _createElementBlock("span", {
                      key: seg.key,
                      class: _normalizeClass(`usage-seg-${seg.key}`),
                      style: _normalizeStyle({ width: seg.pct + '%' })
                    }, null, 6 /* CLASS, STYLE */))
                  }), 128 /* KEYED_FRAGMENT */))
                ], 8 /* PROPS */, _hoisted_356),
                _createElementVNode("div", _hoisted_357, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.usageSegments, (seg) => {
                    return (_openBlock(), _createElementBlock("span", {
                      key: seg.key,
                      class: "usage-legend-item"
                    }, [
                      _createElementVNode("i", {
                        class: _normalizeClass(`usage-seg-${seg.key}`),
                        "aria-hidden": "true"
                      }, null, 2 /* CLASS */),
                      _createTextVNode(" " + _toDisplayString(seg.label) + " · " + _toDisplayString(_ctx.formatTokens(seg.value)), 1 /* TEXT */)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]))
            : _createCommentVNode("v-if", true),
          _createElementVNode("div", _hoisted_358, [
            _createElementVNode("h3", null, _toDisplayString(_ctx.t('usage.modelDistribution')), 1 /* TEXT */),
            (_ctx.usageReport.models.length)
              ? (_openBlock(), _createElementBlock("div", _hoisted_359, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.usageReport.models, (row) => {
                    return (_openBlock(), _createElementBlock("div", {
                      key: row.model,
                      class: "usage-bar-row"
                    }, [
                      _createElementVNode("code", _hoisted_360, _toDisplayString(row.model), 1 /* TEXT */),
                      _createElementVNode("div", _hoisted_361, [
                        _createElementVNode("div", {
                          class: "usage-bar-fill",
                          style: _normalizeStyle({ width: _ctx.usageModelBar(row) })
                        }, null, 4 /* STYLE */)
                      ]),
                      _createElementVNode("span", _hoisted_362, _toDisplayString(_ctx.formatTokens(row.totalTokens)) + " · " + _toDisplayString(row.requests) + " " + _toDisplayString(_ctx.t('usage.requestsUnit')), 1 /* TEXT */)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ]))
              : (_openBlock(), _createElementBlock("div", _hoisted_363, [
                  _createElementVNode("strong", null, _toDisplayString(_ctx.t('empty.usage')), 1 /* TEXT */),
                  _createElementVNode("small", null, _toDisplayString(_ctx.t('empty.usageHint')), 1 /* TEXT */)
                ]))
          ]),
          (_ctx.usageReport.days.length)
            ? (_openBlock(), _createElementBlock("div", _hoisted_364, [
                _createElementVNode("h3", null, _toDisplayString(_ctx.t('usage.dailyTrend')), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_365, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.usageReport.days, (row) => {
                    return (_openBlock(), _createElementBlock("div", {
                      key: row.day,
                      class: "usage-bar-row"
                    }, [
                      _createElementVNode("span", _hoisted_366, _toDisplayString(row.day), 1 /* TEXT */),
                      _createElementVNode("div", _hoisted_367, [
                        _createElementVNode("div", {
                          class: "usage-bar-fill",
                          style: _normalizeStyle({ width: _ctx.usageDayBar(row) })
                        }, null, 4 /* STYLE */)
                      ]),
                      _createElementVNode("span", _hoisted_368, _toDisplayString(_ctx.formatTokens(row.totalTokens)) + " · " + _toDisplayString(row.requests) + " " + _toDisplayString(_ctx.t('usage.requestsUnit')), 1 /* TEXT */)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]))
            : _createCommentVNode("v-if", true),
          (_ctx.usageReport.keys.length)
            ? (_openBlock(), _createElementBlock("div", _hoisted_369, [
                _createElementVNode("h3", null, _toDisplayString(_ctx.t('usage.byKey')), 1 /* TEXT */),
                _createElementVNode("div", _hoisted_370, [
                  _createElementVNode("table", null, [
                    _createElementVNode("thead", null, [
                      _createElementVNode("tr", null, [
                        _createElementVNode("th", null, _toDisplayString(_ctx.t('usage.key')), 1 /* TEXT */),
                        _createElementVNode("th", null, _toDisplayString(_ctx.t('usage.totalRequests')), 1 /* TEXT */),
                        _createElementVNode("th", null, _toDisplayString(_ctx.t('usage.promptTokens')), 1 /* TEXT */),
                        _createElementVNode("th", null, _toDisplayString(_ctx.t('usage.completionTokens')), 1 /* TEXT */),
                        _createElementVNode("th", null, _toDisplayString(_ctx.t('usage.cachedTokens')), 1 /* TEXT */),
                        _createElementVNode("th", null, _toDisplayString(_ctx.t('usage.totalTokens')), 1 /* TEXT */)
                      ])
                    ]),
                    _createElementVNode("tbody", null, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.usageReport.keys, (row) => {
                        return (_openBlock(), _createElementBlock("tr", {
                          key: row.gatewayKeyId
                        }, [
                          _createElementVNode("td", null, _toDisplayString(_ctx.usageKeyLabel(row.gatewayKeyId)), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(row.requests), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(_ctx.formatTokens(row.promptTokens)), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(_ctx.formatTokens(row.completionTokens)), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(_ctx.formatTokens(row.cachedTokens)), 1 /* TEXT */),
                          _createElementVNode("td", null, _toDisplayString(_ctx.formatTokens(row.totalTokens)), 1 /* TEXT */)
                        ]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ])
                  ])
                ])
              ]))
            : _createCommentVNode("v-if", true)
        ])
      ], 512 /* NEED_PATCH */), [
        [_vShow, _ctx.activeSection === 'usage']
      ])
    ]),
    (_ctx.confirmDialog.open)
      ? (_openBlock(), _createElementBlock("div", {
          key: 1,
          class: "modal-overlay",
          onClick: _cache[121] || (_cache[121] = _withModifiers($event => (_ctx.finishConfirmDialog(false)), ["self"]))
        }, [
          _createElementVNode("form", {
            ref: "confirmDialogElement",
            class: "confirm-dialog",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "confirm-dialog-title",
            "aria-describedby": "confirm-dialog-message",
            onKeydown: _cache[119] || (_cache[119] = (...args) => (_ctx.handleConfirmDialogKeydown && _ctx.handleConfirmDialogKeydown(...args))),
            onSubmit: _cache[120] || (_cache[120] = _withModifiers($event => (_ctx.finishConfirmDialog(true)), ["prevent"]))
          }, [
            _createElementVNode("div", null, [
              _cache[136] || (_cache[136] = _createElementVNode("p", { class: "eyebrow" }, "Local AI Gateway", -1 /* CACHED */)),
              _createElementVNode("h2", _hoisted_371, _toDisplayString(_ctx.confirmDialog.title), 1 /* TEXT */),
              _createElementVNode("p", _hoisted_372, _toDisplayString(_ctx.confirmDialog.message), 1 /* TEXT */)
            ]),
            (_ctx.confirmDialog.requiredId)
              ? (_openBlock(), _createElementBlock("label", _hoisted_373, [
                  _createElementVNode("span", null, _toDisplayString(_ctx.t('confirm.typeId', { id: _ctx.confirmDialog.requiredId })), 1 /* TEXT */),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[117] || (_cache[117] = $event => ((_ctx.confirmDialog.typedId) = $event)),
                    autocomplete: "off",
                    placeholder: _ctx.confirmDialog.requiredId,
                    autofocus: ""
                  }, null, 8 /* PROPS */, _hoisted_374), [
                    [_vModelText, _ctx.confirmDialog.typedId]
                  ])
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("div", _hoisted_375, [
              _createElementVNode("button", {
                class: "ghost",
                type: "button",
                onClick: _cache[118] || (_cache[118] = $event => (_ctx.finishConfirmDialog(false)))
              }, _toDisplayString(_ctx.t('action.cancel')), 1 /* TEXT */),
              _createElementVNode("button", {
                class: _normalizeClass({danger: _ctx.confirmDialog.destructive}),
                type: "submit",
                disabled: !!_ctx.confirmDialog.requiredId && _ctx.confirmDialog.typedId !== _ctx.confirmDialog.requiredId
              }, _toDisplayString(_ctx.t('action.confirm')), 11 /* TEXT, CLASS, PROPS */, _hoisted_376)
            ])
          ], 544 /* NEED_HYDRATION, NEED_PATCH */)
        ]))
      : _createCommentVNode("v-if", true)
  ], 64 /* STABLE_FRAGMENT */))
}
