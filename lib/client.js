window.__ModuleLoader__.load({
	id: "@benrong/dsh-prompt-studio",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		const R = typeof react.useState === "function" ? react : react.default;
		const h = R.createElement;
		/**
		 * DSH 0.2.2 turned the docked composer into a CSS containment context
		 * (`container-type: inline-size` on the controls row). Under containment,
		 * `position: fixed` resolves against the composer, not the viewport, so a
		 * panel mounted inside the slot is clipped and dragged to the right. The
		 * shipped slot contract states the fix verbatim: "fixed overlays must portal
		 * to the document body because the docked composer contains them."
		 */
		let reactDom = require("react-dom");
		const createPortal = typeof reactDom.createPortal === "function"
			? reactDom.createPortal
			: (reactDom.default && typeof reactDom.default.createPortal === "function" ? reactDom.default.createPortal : null);
		const useState = R.useState;
		const useRef = R.useRef;
		const useEffect = R.useEffect;
		const useCallback = R.useCallback;
		const useMemo = R.useMemo;
		//#region styles.js
		var STYLE_ID = "dsh-prompt-polish-style";
		/**
		 * One stylesheet, injected once and shared by every occurrence. Theme tokens
		 * only, so the panel follows light/dark and the rest of the composer.
		 */
		/**
		 * 控件规范（全部走 --dsw 主题 token，浅/深色自动跟随）：
		 *   高度三档   seat 26 / 常规控件 28 / mini 24（结果区小按钮）
		 *   圆角       面板 14、控件 8、tab 组 9、tab/关闭 7
		 *   字号       面板 13、按钮/seat/tab 12、sel/meta/mini 11.5
		 *   内边距     按钮 0 12px、mini 0 8px、tab 0 10px
		 *   间距       footer gap 8、head gap 6
		 *   交互态     默认 / hover(bg-layer-2 + border-l2) / active(border-l1 当底色，
		 *              主按钮走 brightness) / disabled(opacity .45 + not-allowed + title 说明原因)
		 *              / loading(主按钮换"停止"、抽取换文案并禁用、输出区闪标) / focus-visible(品牌色描边)
		 *   防裁切     按钮 white-space:nowrap + flex:0 0 auto（永不被挤扁换行），
		 *              让 meta 文本(ellipsis)和 select(min-width 72px)去承担收缩
		 */
		var CSS = [
			".pp-seatwrap{position:relative;display:inline-flex;align-items:center;justify-content:center;border:none;border-radius:var(--dsw-radius-sm);background:transparent}",
			"@media (hover:hover){.pp-seatwrap[data-open=\"0\"]:hover::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 6px);right:0;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:4px 10px;font-size:12px;line-height:1.4;white-space:nowrap;z-index:60;box-shadow:0 2px 8px rgba(0,0,0,.25);pointer-events:none}}",
			".pp-seatwrap[data-busy=\"1\"] .pp-glyph{animation:pp-seat-pulse 1.1s ease-in-out infinite}",
			".pp-seat{position:relative;display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 8px;border:none;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-secondary);font-size:13px;font-weight:400;line-height:20px;cursor:pointer;font-family:inherit;white-space:nowrap;outline:none;transition:background .12s ease}",
			"@media (hover:hover){.pp-seat:hover:not(:disabled),.pp-seatwrap[data-open=\"1\"] .pp-seat{background:var(--dsw-alias-interactive-bg-hover)}}",
			".pp-seatwrap[data-busy=\"1\"] .pp-seat{background:var(--dsw-alias-interactive-bg-hover)}",
			".pp-seat:focus-visible{box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}",
			".pp-seat:disabled{cursor:default;color:var(--dsw-alias-label-dimmed)}",
			"@keyframes pp-seat-pulse{0%,100%{opacity:.45}50%{opacity:1}}",
			"@media (prefers-reduced-motion:reduce){.pp-seatwrap[data-busy=\"1\"] .pp-glyph{animation:none}}",
			".pp-seat .pp-btn.pp-mini{margin-left:6px;padding:1px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:11px}",
			"@media (hover:hover){.pp-seat .pp-btn.pp-mini:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}}",
			".pp-skillview{display:flex;flex-direction:column;gap:8px}",
			".pp-skillhead{display:flex;align-items:center;gap:6px;min-width:0}",
			".pp-skilltitle{font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary)}",
			".pp-skillhead .pp-spacer{flex:1 1 auto}",
			".pp-skilllist{display:flex;flex-direction:column;gap:6px}",
			".pp-skillrow{display:flex;align-items:stretch;gap:4px;min-width:0}",
			".pp-skillitem{display:flex;flex-direction:column;align-items:flex-start;gap:2px;flex:1 1 auto;min-width:0;text-align:left;padding:7px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-family:inherit;font-size:12px;line-height:1.45;cursor:pointer;transition:background .12s ease,border-color .12s ease}",
			".pp-skillitem:hover{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1)}",
			".pp-skillitem:active{background:var(--dsw-alias-border-l1)}",
			".pp-skillitem[data-on=\"1\"]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-1)}",
			".pp-skillitem:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}",
			".pp-skillname{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}",
			".pp-skilldesc{color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.5;white-space:pre-wrap;word-break:break-word}",
			".pp-skilltag{flex:0 0 auto;font-size:10.5px;line-height:1.4;padding:1px 5px;border-radius:5px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary)}",
			".pp-skillacts{display:flex;flex-direction:column;gap:4px;flex:0 0 auto}",
			".pp-skillform{display:flex;flex-direction:column;gap:6px;padding:9px 10px;border:1px dashed var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2)}",
			".pp-input{width:100%;height:28px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:12px;font-family:inherit;box-sizing:border-box;outline:none;transition:border-color .12s ease}",
			".pp-input:focus{border-color:var(--dsw-alias-brand-primary)}",
			".pp-skillpre{white-space:pre-wrap;word-break:break-word;font-size:11.5px;line-height:1.55;margin:0;font-family:inherit;color:var(--dsw-alias-label-primary);max-height:150px;overflow:auto;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:7px;padding:6px 8px}",
			".pp-skillbar{display:flex;align-items:center;gap:6px;margin:0 0 8px;padding:5px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);font-size:11.5px;color:var(--dsw-alias-label-secondary);min-width:0}",
			".pp-skillbar b{color:var(--dsw-alias-label-primary);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}",
			".pp-skillbar .pp-btn{margin-left:auto}",
			".pp-glyph{font-size:12px;line-height:1}",
			".pp-btn[data-on=\"1\"]{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);font-weight:600}",
			".pp-hist{display:flex;flex-direction:column;gap:8px}",
			/**
			 * `.pp-body` is a scroll container and `.pp-hist` a flex column; every
			 * child carries `overflow:hidden` somewhere, which zeroes the flex
			 * min-size, so with many records the column SHRINKS each card instead of
			 * scrolling — rows get squashed and their text clipped mid-glyph. Pin
			 * children to their natural height so the body scrolls instead.
			 */
			".pp-hist > *{flex:0 0 auto}",
			".pp-hitem{border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}",
			".pp-hhead{display:flex;align-items:center;gap:6px;padding:7px 10px;font-size:11.5px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none;min-width:0}",
			".pp-hhead:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);color:var(--dsw-alias-label-primary)}",
			".pp-htime{color:var(--dsw-alias-label-primary);font-weight:600;flex:0 0 auto}",
			".pp-hwhat{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}",
			".pp-harrow{margin-left:auto;flex:0 0 auto}",
			".pp-hbody{padding:0 10px 8px;border-top:1px dashed var(--dsw-alias-border-l1)}",
			".pp-hlabel{font-size:11px;color:var(--dsw-alias-label-secondary);margin:8px 0 3px}",
			".pp-hpre{white-space:pre-wrap;word-break:break-word;font-size:12px;line-height:1.55;margin:0;font-family:inherit;color:var(--dsw-alias-label-primary);max-height:170px;overflow:auto;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:7px;padding:6px 8px}",
			".pp-hrow{display:flex;gap:8px;justify-content:flex-end;margin-top:8px}",
			".pp-consent{margin:0 0 10px;padding:10px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-2)}",
			".pp-consent p{margin:0 0 8px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-primary)}",
			".pp-consent .pp-hrow{margin-top:0}",
			".pp-usage{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin:0 0 6px}",
			".pp-cmpbar{display:flex;align-items:center;gap:6px;margin:0 0 8px;min-width:0}",
			".pp-cmp{display:flex;gap:6px;align-items:stretch}",
			".pp-ccol{flex:1 1 0;min-width:0;display:flex;flex-direction:column;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}",
			".pp-chead{display:flex;align-items:center;gap:4px;padding:5px 8px;font-size:11px;color:var(--dsw-alias-label-secondary);border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}",
			".pp-ctitle{font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
			".pp-csize{margin-left:auto;flex:0 0 auto}",
			".pp-cbody{margin:0;padding:6px 8px;font-size:11.5px;line-height:1.55;white-space:pre-wrap;word-break:break-word;font-family:inherit;color:var(--dsw-alias-label-primary);overflow:auto;max-height:230px;flex:1 1 auto}",
			".pp-cmp[data-stack=\"1\"]{flex-direction:column}",
			".pp-cmp[data-stack=\"1\"] .pp-cbody{max-height:110px}",
			".pp-csum{margin:8px 0 0;padding:8px 10px;border:1px dashed var(--dsw-alias-border-l1);border-radius:9px;font-size:11.5px;line-height:1.7;color:var(--dsw-alias-label-secondary)}",
			".pp-csum b{color:var(--dsw-alias-label-primary);font-weight:600}",
			".pp-panel{position:fixed;z-index:1200;width:560px;max-width:calc(100vw - 24px);max-height:min(66vh,560px);display:flex;flex-direction:column;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-overlay);box-shadow:0 18px 48px rgba(0,0,0,.28);overflow:hidden;font-size:13px;color:var(--dsw-alias-label-primary)}",
			".pp-head{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);min-width:0}",
			".pp-titlebar{flex:0 0 auto;display:flex;flex-direction:column;min-width:0;position:relative;z-index:2}",
			".pp-resize{position:absolute;right:2px;bottom:2px;width:16px;height:16px;cursor:nwse-resize;z-index:3;background:transparent}",
			".pp-resize::after{content:\"\";position:absolute;right:4px;bottom:4px;width:7px;height:7px;border-right:2px solid var(--dsw-alias-border-l1);border-bottom:2px solid var(--dsw-alias-border-l1);border-radius:0 0 3px 0}",
			".pp-tabs{display:inline-flex;gap:2px;padding:2px;border-radius:9px;background:var(--dsw-alias-bg-base);flex:0 1 auto;min-width:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}",
			".pp-tabs::-webkit-scrollbar{display:none}",
			".pp-tab{height:24px;padding:0 10px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer;font-family:inherit;white-space:nowrap;flex:0 0 auto;transition:background .12s ease,color .12s ease}",
			".pp-tab:hover:not(:disabled):not([data-on=\"1\"]){background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}",
			".pp-tab:active:not(:disabled){background:var(--dsw-alias-border-l1)}",
			".pp-tab[data-on=\"1\"]{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-weight:600}",
			".pp-tab:disabled{opacity:.45;cursor:not-allowed}",
			".pp-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}",
			".pp-chipwrap{display:flex;align-items:center;gap:0;margin-left:4px;flex:0 0 auto}",
			".pp-chip{height:24px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1;cursor:pointer;font-family:inherit;padding:0 8px;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}",
			".pp-chip[data-on=\"1\"]{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}",
			".pp-chip:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2)}",
			".pp-chip:disabled{opacity:.45;cursor:not-allowed}",
			".pp-chip-x{height:24px;min-width:18px;margin:0;border:1px solid var(--dsw-alias-border-l1);border-left:0;border-radius:0 7px 7px 0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1;cursor:pointer;font-family:inherit;padding:0 4px}",
			".pp-chip-x[data-on=\"1\"]{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}",
			".pp-chip-x:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2)}",
			".pp-mismatch{position:relative;z-index:2;flex:0 0 auto;padding:4px 12px;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l1);white-space:normal;overflow-wrap:anywhere}",
			".pp-spacer{flex:1 1 auto}",
			".pp-x{width:24px;height:24px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;font-size:15px;line-height:1;flex:0 0 auto;transition:background .12s ease,color .12s ease}",
			".pp-x:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}",
			".pp-x:active{background:var(--dsw-alias-border-l1)}",
			".pp-x:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}",
			".pp-body{flex:1 1 auto;overflow:auto;padding:12px 14px}",
			".pp-free .pp-body{display:flex;flex-direction:column}",
			".pp-free .pp-ta{flex:1 1 auto;min-height:96px;resize:none}",
			".pp-free .pp-out{flex:1 1 auto;overflow:auto}",
			".pp-free .pp-hpre,.pp-free .pp-skillpre,.pp-free .pp-cbody{max-height:none}",
			".pp-free .pp-cmp{flex:1 1 auto;min-height:0}",
			".pp-note{color:var(--dsw-alias-label-secondary);font-size:12px;margin:0 0 8px}",
			".pp-ta{width:100%;min-height:64px;padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:12.5px;font-family:inherit;resize:vertical;box-sizing:border-box;outline:none;transition:border-color .12s ease}",
			".pp-ta:focus{border-color:var(--dsw-alias-brand-primary)}",
			".pp-outbar{display:flex;justify-content:flex-end;margin:0 0 6px}",
			".pp-out{white-space:pre-wrap;word-break:break-word;font-size:12.5px;line-height:1.62;margin:0;font-family:inherit;color:var(--dsw-alias-label-primary)}",
			".pp-out:empty::before{content:attr(data-placeholder);color:var(--dsw-alias-label-secondary)}",
			".pp-caret{display:inline-block;width:6px;height:14px;margin-left:2px;vertical-align:-2px;background:var(--dsw-alias-brand-primary);animation:pp-blink 1s steps(2,start) infinite}",
			"@keyframes pp-blink{to{visibility:hidden}}",
			".pp-err{padding:8px 10px;border-radius:9px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-state-error-primary);font-size:12px;margin-bottom:8px;white-space:pre-wrap}",
			".pp-foot{display:flex;align-items:center;gap:8px;padding:9px 12px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);min-width:0}",
			".pp-meta{color:var(--dsw-alias-label-secondary);font-size:11.5px;flex:0 1 auto;min-width:0;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
			".pp-vars{margin-top:8px;padding-top:8px;border-top:1px dashed var(--dsw-alias-border-l1)}",
			".pp-vlist{list-style:none;padding:0;margin:0 0 8px;display:flex;flex-direction:column;gap:4px}",
			".pp-vlist li{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-primary)}",
			".pp-vlist code{padding:1px 5px;border-radius:5px;background:var(--dsw-alias-bg-layer-2);font-size:11.5px}",
			".pp-vwhy{color:var(--dsw-alias-label-secondary)}",
			".pp-btn{height:28px;padding:0 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-label-primary) 8%,var(--dsw-alias-bg-base)),var(--dsw-alias-bg-base));box-shadow:inset 0 1px 0 color-mix(in srgb,var(--dsw-alias-label-primary) 14%,transparent),0 1px 4px rgba(0,0,0,.22);color:var(--dsw-alias-label-primary);font-size:12px;line-height:26px;cursor:pointer;font-family:inherit;white-space:nowrap;flex:0 0 auto;transition:background .12s ease,border-color .12s ease,color .12s ease,filter .12s ease,box-shadow .18s ease}",
			".pp-btn:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-label-primary) 14%,var(--dsw-alias-bg-layer-2)),var(--dsw-alias-bg-layer-2));border-color:var(--dsw-alias-border-l2);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--dsw-alias-label-primary) 20%,transparent),0 2px 8px rgba(0,0,0,.26)}",
			".pp-btn:active:not(:disabled){background:var(--dsw-alias-border-l1)}",
			".pp-btn:disabled{opacity:.45;cursor:not-allowed}",
			".pp-btn:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:1px}",
			".pp-btn[data-primary=\"1\"]{background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-label-primary) 16%,var(--dsw-alias-state-business-primary)),var(--dsw-alias-state-business-primary));border-color:var(--dsw-alias-state-business-primary);color:#fff;font-weight:600;box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 22%,transparent),0 0 12px color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,transparent)}",
			".pp-btn[data-primary=\"1\"]:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-label-primary) 16%,var(--dsw-alias-state-business-primary)),var(--dsw-alias-state-business-primary));filter:brightness(1.14);box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 30%,transparent),0 0 16px color-mix(in srgb,var(--dsw-alias-state-business-primary) 60%,transparent)}",
			".pp-btn[data-primary=\"1\"]:active:not(:disabled){background:var(--dsw-alias-state-business-primary);filter:brightness(.88)}",
			".pp-mini{height:24px;padding:0 8px;font-size:11.5px;line-height:22px}",
			".pp-sel{height:28px;flex:0 1 auto;min-width:72px;max-width:190px;padding:0 6px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-label-primary) 6%,var(--dsw-alias-bg-base)),var(--dsw-alias-bg-base));box-shadow:inset 0 1px 0 color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent);color:var(--dsw-alias-label-secondary);font-size:11.5px;font-family:inherit;cursor:pointer;outline:none;transition:background .12s ease,color .12s ease,border-color .12s ease}",
			".pp-sel:hover:not(:disabled){color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}",
			".pp-sel:disabled{opacity:.45;cursor:not-allowed}",
			".pp-sel:focus{border-color:var(--dsw-alias-brand-primary)}",
			".pp-sel:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}",
			/**
			 * The native popup's SURFACE follows the select's `color-scheme`, but
			 * its option TEXT inherits our themed `color` — when the scheme resolves
			 * light (OS light + `color-scheme:light dark` root), the popup renders a
			 * white surface with light-gray theme text: the "white dropdown" report.
			 * Paint the option/optgroup surfaces explicitly from theme tokens so the
			 * popup follows the DSH theme in every pointer state, scheme or no scheme.
			 */
			".pp-sel option{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary)}",
			".pp-sel option:checked{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 45%,var(--dsw-alias-bg-base));color:#fff}",
			".pp-sel optgroup{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary)}",
			".pp-sel optgroup option{color:var(--dsw-alias-label-primary)}",
		].join("\n");
		function ensureStyle() {
			if (typeof document === "undefined" || document.getElementById(STYLE_ID) !== null) return;
			var tag = document.createElement("style");
			tag.id = STYLE_ID;
			tag.textContent = CSS;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region api.js
		var OPTIMIZE_ROUTE = "/prompt-polish/optimize";
		var MODELS_ROUTE = "/prompt-polish/models";
		var EXTRACT_ROUTE = "/prompt-polish/extract-variables";
		var SKILLS_ROUTE = "/prompt-polish/skills";
		var SKILL_READ_ROUTE = "/prompt-polish/skills/read";
		/**
		 * Feature flag: the Skill-preset UI (header button + reminder bar +
		 * settings view + instruction injection) was removed at the user's
		 * request for TRAE parity. The settings code stays below, unreachable.
		 */
		var SKILL_UI_ENABLED = false;
		/**
		 * Native form controls (the template <select>'s dropdown popup) ignore
		 * CSS-variable themes and follow the element's `color-scheme`. Nothing
		 * sets it in the GUI, so popups render OS-light (white) over the dark
		 * panel. Read the live theme token off the panel and set color-scheme
		 * from its luminance so popups match whichever theme is active.
		 */
		function isDarkColor(raw) {
			var s = String(raw || "").trim();
			var m = /^#([0-9a-f]{6})$/i.exec(s);
			var lum;
			if (m) {
				var n = parseInt(m[1], 16);
				lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
			} else {
				m = /^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(s);
				if (!m) return true;
				lum = (0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3])) / 255;
			}
			return lum < 0.5;
		}
		/**
		 * Where the pinned polish model lives. The composer's own model can be an
		 * image model, which cannot answer a text rewrite, so the panel keeps a
		 * choice of its own and empty means "follow the composer".
		 */
		var PIN_KEY = "dsh.prompt-polish/model";
		function readPin() {
			try {
				var raw = localStorage.getItem(PIN_KEY);
				return typeof raw === "string" ? raw : "";
			} catch {
				return "";
			}
		}
		function writePin(value) {
			try {
				if (value === "") localStorage.removeItem(PIN_KEY);
				else localStorage.setItem(PIN_KEY, value);
			} catch {}
		}
		/**
		 * Pinned default template ("默认模板"): the template id pinned via the
		 * lock button beside the template dropdown. A template implies its
		 * optimization-mode family, so opening the panel or running an in-place
		 * polish starts on the pinned template and its family. Empty string =
		 * unpinned; the panel then uses the session's last-chosen template.
		 */
		var PIN_KEY = "dsh.prompt-polish/pinned-template";
		var LEGACY_PIN_KEYS = ["dsh.prompt-polish/mode", "dsh.prompt-polish/pinned-mode"];
		function readPinned() {
			try {
				var raw = localStorage.getItem(PIN_KEY);
				return typeof raw === "string" ? raw : "";
			} catch {
				return "";
			}
		}
		function writePinned(value) {
			try {
				if (value === "") localStorage.removeItem(PIN_KEY);
				else localStorage.setItem(PIN_KEY, value);
			} catch {}
		}
		for (var li = 0; li < LEGACY_PIN_KEYS.length; li++) {
			try {
				localStorage.removeItem(LEGACY_PIN_KEYS[li]);
			} catch {}
		}
		/**
		 * Polish Skill presets, stored locally: one optional selection plus the
		 * user's own instruction sets. DSH skills are referenced by name and their
		 * content is read from the host at selection time; custom presets carry
		 * their instructions inline.
		 */
		var SKILL_STORE_KEY = "dsh.prompt-polish/skills";
		var SKILL_NAME_MAX = 80;
		var SKILL_INSTRUCTIONS_MAX = 60000;
		var SKILL_CUSTOM_MAX = 30;
		function emptySkillStore() {
			return { selected: null, custom: [] };
		}
		function readSkillStore() {
			try {
				var raw = localStorage.getItem(SKILL_STORE_KEY);
				if (typeof raw !== "string" || raw === "") return emptySkillStore();
				var parsed = JSON.parse(raw);
				if (parsed === null || typeof parsed !== "object") return emptySkillStore();
				var custom = [];
				if (Array.isArray(parsed.custom)) {
					for (var i = 0; i < parsed.custom.length && custom.length < SKILL_CUSTOM_MAX; i++) {
						var p = parsed.custom[i];
						if (p === null || typeof p !== "object") continue;
						if (typeof p.id !== "string" || p.id === "" || typeof p.name !== "string" || p.name.trim() === "" || typeof p.instructions !== "string") continue;
						custom.push({
							id: p.id,
							name: p.name.slice(0, SKILL_NAME_MAX),
							instructions: p.instructions.slice(0, SKILL_INSTRUCTIONS_MAX)
						});
					}
				}
				var selected = null;
				var s = parsed.selected;
				if (s !== null && typeof s === "object") {
					if (s.kind === "dsh" && typeof s.name === "string" && s.name !== "") selected = { kind: "dsh", name: s.name };
					else if (s.kind === "custom" && typeof s.id === "string" && s.id !== "") selected = { kind: "custom", id: s.id };
				}
				return { selected: selected, custom: custom };
			} catch {
				return emptySkillStore();
			}
		}
		function writeSkillStore(store) {
			try {
				localStorage.setItem(SKILL_STORE_KEY, JSON.stringify(store));
			} catch {}
		}
		function newSkillId() {
			return "s" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
		}
		/**
		 * Polish history, v2: a consent-gated, version-chained local record.
		 *
		 * The envelope is `{ schemaVersion, consent, entries }`. consent gates
		 * persistence: "unknown" saves nothing and raises the consent card after
		 * the first successful run; "granted" persists; "declined" persists
		 * nothing and wipes what was there. Entries form chains — an iterate run
		 * points at the version it revised via parentId/rootId — so 对比 and
		 * 删除整条链 operate on something honest. A legacy bare-array store (the
		 * first shipped format) migrates to consent:"granted" with normalized
		 * entries, preserving what the user already had. Any storage failure
		 * degrades to no-persistence rather than breaking a run.
		 */
		var HISTORY_KEY = "dsh.prompt-polish/history";
		var HISTORY_SCHEMA = 2;
		var HISTORY_MAX = 50;
		var HISTORY_CLIP = 4000;
		function clip(text) {
			if (typeof text !== "string") return "";
			return text.length > HISTORY_CLIP ? text.slice(0, HISTORY_CLIP) + "…" : text;
		}
		function emptyHistoryStore() {
			return { schemaVersion: HISTORY_SCHEMA, consent: "unknown", entries: [] };
		}
		/** Timestamps collide; the random tail keeps entry ids unique. */
		function newEntryId() {
			return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
		}
		/** Fill in fields older formats lack, so views never branch on shape. */
		function normalizeEntry(entry) {
			var e = entry && typeof entry === "object" ? entry : {};
			var id = typeof e.id === "string" && e.id !== "" ? e.id : String(e.id === void 0 || e.id === null ? newEntryId() : e.id);
			return {
				id: id,
				rootId: typeof e.rootId === "string" && e.rootId !== "" ? e.rootId : id,
				parentId: typeof e.parentId === "string" ? e.parentId : null,
				at: typeof e.at === "number" ? e.at : typeof e.id === "number" ? e.id : Date.now(),
				mode: typeof e.mode === "string" ? e.mode : "",
				template: typeof e.template === "string" ? e.template : "",
				templateId: typeof e.templateId === "string" ? e.templateId : "",
				model: typeof e.model === "string" ? e.model : "",
				input: typeof e.input === "string" ? e.input : "",
				output: typeof e.output === "string" ? e.output : "",
				usage: e.usage && typeof e.usage === "object" ? e.usage : void 0,
				elapsedMs: typeof e.elapsedMs === "number" ? e.elapsedMs : 0,
				source: typeof e.source === "string" ? e.source : "run"
			};
		}
		function readHistoryStore() {
			try {
				var raw = localStorage.getItem(HISTORY_KEY);
				if (typeof raw !== "string" || raw === "") return emptyHistoryStore();
				var parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) {
					return { schemaVersion: HISTORY_SCHEMA, consent: "granted", entries: parsed.map(normalizeEntry) };
				}
				if (parsed === null || typeof parsed !== "object") return emptyHistoryStore();
				return {
					schemaVersion: HISTORY_SCHEMA,
					consent: parsed.consent === "granted" || parsed.consent === "declined" ? parsed.consent : "unknown",
					entries: Array.isArray(parsed.entries) ? parsed.entries.map(normalizeEntry) : []
				};
			} catch {
				return emptyHistoryStore();
			}
		}
		function writeHistoryStore(store) {
			try {
				localStorage.setItem(HISTORY_KEY, JSON.stringify(store));
			} catch {}
		}
		/**
		 * Over-capacity prune: drop whole oldest chains first (the newest chain is
		 * never dropped wholesale), then trim tail entries one by one, re-parenting
		 * their children so every surviving chain stays walkable.
		 */
		function pruneEntries(entries) {
			if (entries.length <= HISTORY_MAX) return entries;
			var roots = [];
			var seen = {};
			for (var i = 0; i < entries.length; i++) {
				var r = entries[i].rootId || entries[i].id;
				if (!seen[r]) {
					seen[r] = true;
					roots.push(r);
				}
			}
			var dropped = {};
			var remaining = entries.length;
			for (var k = roots.length - 1; k >= 1 && remaining > HISTORY_MAX; k--) {
				var size = 0;
				for (var i2 = 0; i2 < entries.length; i2++) if ((entries[i2].rootId || entries[i2].id) === roots[k]) size++;
				remaining -= size;
				dropped[roots[k]] = true;
			}
			var result = [];
			for (var i3 = 0; i3 < entries.length; i3++) {
				if (!dropped[entries[i3].rootId || entries[i3].id]) result.push(entries[i3]);
			}
			while (result.length > HISTORY_MAX) {
				var oldest = result.pop();
				for (var j = 0; j < result.length; j++) {
					if (result[j].parentId === oldest.id) {
						result[j].parentId = oldest.parentId || null;
						if (result[j].parentId === null) result[j].rootId = result[j].id;
					}
				}
			}
			return result;
		}
		function appendEntry(store, entry) {
			return {
				schemaVersion: HISTORY_SCHEMA,
				consent: store.consent,
				entries: pruneEntries([entry].concat(store.entries))
			};
		}
		/** Remove one version; its children splice up to the removed node's parent. */
		function dropEntry(entries, id) {
			var removed = null;
			var next = [];
			for (var i = 0; i < entries.length; i++) {
				if (entries[i].id === id) removed = entries[i];
				else next.push(entries[i]);
			}
			if (removed === null) return entries;
			for (var j = 0; j < next.length; j++) {
				if (next[j].parentId === id) {
					next[j].parentId = removed.parentId;
					if (next[j].parentId === null) next[j].rootId = next[j].id;
				}
			}
			return next;
		}
		function dropChain(entries, rootId) {
			return entries.filter(function(entry) {
				return entry.rootId !== rootId;
			});
		}
		/** One chain, oldest first: 原稿 → 每一次润色. */
		function chainOf(entries, rootId) {
			var chain = [];
			for (var i = 0; i < entries.length; i++) {
				if (entries[i].rootId === rootId) chain.push(entries[i]);
			}
			return chain.reverse();
		}
		/** Token sentence used by the result area, history cards and 对比. */
		function usageText(usage) {
			if (usage && typeof usage.inputTokens === "number" && typeof usage.outputTokens === "number") {
				return "本次 " + usage.inputTokens + " 输入 + " + usage.outputTokens + " 输出 = " + (typeof usage.totalTokens === "number" ? usage.totalTokens : usage.inputTokens + usage.outputTokens) + " tokens";
			}
			return "本次用量未提供";
		}
		/** Local "Sep 28 14:03" stamp without leaning on locale surprises. */
		function formatWhen(ms) {
			var d = new Date(ms);
			var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
			var pad = function(n) {
				return (n < 10 ? "0" : "") + n;
			};
			return months[d.getMonth()] + " " + d.getDate() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
		}
		/**
		 * 智能火苗的判分：纯本地、纯字符串，绝不调用模型。
		 * 分数越高代表草稿越可能“没说清”，达到阈值火才烧起来：
		 *   burn ≥ 4：短、缺动作/背景/输出形式或用词模糊，最值得润色；
		 *   ember 2-3：介于两者之间，火调暗；
		 *   quiet：空草稿、长而完整的草稿，或者刚润色过的同一份文本。
		 */
		var HINT_INTENT = /帮我|请|给我|写一|写个|做个|来一|生成|翻译|总结|分析|优化|起草|列出|设计|实现|检查|改写|润色|回答|解释|评估|编写|拟/;
		var HINT_OUTPUT = /格式|表格|列表|要点|步骤|json|JSON|Markdown|markdown|字数|字以内|字左右|正式|口语|风格|结构|分点|大纲|一段|一篇|条理/;
		var HINT_CONTEXT = /背景|目标|因为|由于|需要|用途|场景|对象|受众|上周|本周|今天|明天|昨天|项目|公司|客户|领导|老师|数据|主题|题目|时间/;
		var HINT_VAGUE = /随便|简单写|大概|看看|试试|优化一下|来一个|帮我写个|写个.{0,6}就行/;
		function scoreDraft(text) {
			var raw = typeof text === "string" ? text : "";
			if (raw.trim() === "") return { level: "quiet", score: 0, reasons: [] };
			var compact = raw.replace(/\s+/g, "");
			var score = 0;
			var reasons = [];
			if (compact.length < 80) {
				score += 2;
				reasons.push("内容较短");
			}
			if (!HINT_INTENT.test(raw)) {
				score += 1;
				reasons.push("没有明确的动作要求");
			}
			if (!HINT_OUTPUT.test(raw)) {
				score += 1;
				reasons.push("没有说清输出形式");
			}
			if (!HINT_CONTEXT.test(raw)) {
				score += 1;
				reasons.push("缺少背景或对象");
			}
			if (HINT_VAGUE.test(raw)) {
				score += 2;
				reasons.push("要求比较模糊");
			}
			if (compact.length > 600) {
				score -= 3;
				reasons.push("内容已经比较完整");
			}
			var level = score >= 4 ? "burn" : score >= 2 ? "ember" : "quiet";
			return { level: level, score: score, reasons: reasons };
		}
		/**
		 * 结构变化：确定性的前后对照，行级 LCS 加上“目标/背景/约束/输出格式”
		 * 四个角色标记的有无——全部本地计算，展示为“本机分析”，绝不冒充模型判断。
		 */
		var DIFF_LINE_CAP = 400;
		function splitLines(text) {
			var t = String(text === void 0 || text === null ? "" : text).replace(/\r\n?/g, "\n").replace(/\s+$/, "");
			return t === "" ? [] : t.split("\n");
		}
		function lineDiffCounts(a, b) {
			if (a.length > DIFF_LINE_CAP || b.length > DIFF_LINE_CAP) {
				return { added: Math.max(0, b.length - a.length), removed: Math.max(0, a.length - b.length), approximate: true };
			}
			var n = a.length;
			var m = b.length;
			var width = m + 1;
			var table = new Int32Array((n + 1) * width);
			for (var i = n - 1; i >= 0; i--) {
				var row = i * width;
				var below = row + width;
				for (var j = m - 1; j >= 0; j--) {
					table[row + j] = a[i] === b[j] ? table[below + j + 1] + 1 : Math.max(table[below + j], table[row + j + 1]);
				}
			}
			var common = 0;
			var x = 0;
			var y = 0;
			while (x < n && y < m) {
				if (a[x] === b[y]) {
					common++;
					x++;
					y++;
				} else if (table[(x + 1) * width + y] >= table[x * width + y + 1]) {
					x++;
				} else {
					y++;
				}
			}
			return { added: m - common, removed: n - common, approximate: false };
		}
		var STRUCT_ROLES = [
			["goal", "目标/动作", /帮我|请|给我|目标是|需要你|你要|任务|帮我做/],
			["context", "背景", /背景|上下文|因为|由于|对象|受众|场景|用途|上周|本周|今天|数据|项目/],
			["constraints", "约束", /不要|不能|必须|限制|不超过|至少|避免|禁止|只能|仅限/],
			["format", "输出格式", /格式|表格|列表|要点|步骤|json|JSON|Markdown|markdown|字数|分点|大纲|一段|正式|口语/]
		];
		function analyzeChange(before, after) {
			var a = splitLines(before);
			var b = splitLines(after);
			var counts = lineDiffCounts(a, b);
			var beforeText = typeof before === "string" ? before : "";
			var afterText = typeof after === "string" ? after : "";
			var gained = [];
			var lost = [];
			for (var i = 0; i < STRUCT_ROLES.length; i++) {
				var role = STRUCT_ROLES[i];
				var had = role[2].test(beforeText);
				var has = role[2].test(afterText);
				if (!had && has) gained.push(role[1]);
				else if (had && !has) lost.push(role[1]);
			}
			return {
				beforeChars: beforeText.replace(/\s+/g, "").length,
				afterChars: afterText.replace(/\s+/g, "").length,
				addedLines: counts.added,
				removedLines: counts.removed,
				approximate: counts.approximate,
				gained: gained,
				lost: lost
			};
		}
		function formatWhen(ms) {
			var d = new Date(ms);
			var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
			var pad = function(n) {
				return (n < 10 ? "0" : "") + n;
			};
			return months[d.getMonth()] + " " + d.getDate() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
		}
		/**
		 * Ask the host half which models the panel may pin.
		 * @returns the current selection plus provider-grouped models.
		 */
		async function fetchModels() {
			var response = await fetch(MODELS_ROUTE, {
				method: "GET",
				credentials: "same-origin"
			});
			if (!response.ok) throw new Error("HTTP " + response.status);
			return await response.json();
		}
		/**
		 * List the profile's DSH skills (metadata only) for the Skill settings view.
		 * @param cwd - the session workspace, so project-local skills are included.
		 * @returns the skill summaries.
		 */
		async function fetchSkills(cwd, signal) {
			var url = SKILLS_ROUTE;
			if (typeof cwd === "string" && cwd !== "") url += "?cwd=" + encodeURIComponent(cwd);
			var response = await fetch(url, {
				method: "GET",
				credentials: "same-origin",
				signal
			});
			var payload = void 0;
			try {
				payload = await response.json();
			} catch {}
			if (!response.ok) {
				var detail = payload && typeof payload.message === "string" ? payload.message : "";
				throw new Error(detail !== "" ? detail : "读取 Skill 列表失败（HTTP " + response.status + "）");
			}
			return payload && Array.isArray(payload.skills) ? payload.skills : [];
		}
		/**
		 * Read one DSH skill's full instructions.
		 * @param name - the skill name.
		 * @param cwd - the session workspace.
		 * @returns `{ name, description, instructions }`.
		 */
		async function fetchSkillInstructions(name, cwd, signal) {
			var body = { name: name };
			if (typeof cwd === "string" && cwd !== "") body.cwd = cwd;
			var response = await fetch(SKILL_READ_ROUTE, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(body),
				credentials: "same-origin",
				signal
			});
			var payload = void 0;
			try {
				payload = await response.json();
			} catch {}
			if (!response.ok) {
				var detail = payload && typeof payload.message === "string" ? payload.message : "";
				throw new Error(detail !== "" ? detail : "读取 Skill 失败（HTTP " + response.status + "）");
			}
			return payload;
		}
		/**
		 * Module-level catalog cache with a short TTL + in-flight dedup.
		 *
		 * Every composer mount used to re-fetch `/models`, so switching sessions
		 * re-paid the round trip even though the template half of the answer never
		 * changes within a run. 30s keeps the model half fresh enough for a
		 * mid-session provider addition while making re-mounts instant, and the
		 * shared promise stops two composers mounting at once from firing twice.
		 * Failures are NOT cached: the next mount retries.
		 */
		var CATALOG_TTL_MS = 30000;
		var catalogCache = null;
		var catalogInflight = null;
		function loadCatalog() {
			if (catalogCache !== null && Date.now() - catalogCache.at < CATALOG_TTL_MS) return Promise.resolve(catalogCache.data);
			if (catalogInflight === null) {
				catalogInflight = fetchModels().then(function(data) {
					catalogCache = {
						at: Date.now(),
						data
					};
					catalogInflight = null;
					return data;
				}, function(cause) {
					catalogInflight = null;
					throw cause;
				});
			}
			return catalogInflight;
		}
		/**
		 * The tab row and the template picker are NOT hardcoded here. They come from
		 * `GET ${MODELS_ROUTE}`, which mirrors the host's own template library, so a
		 * new template or a new `optimizationMode` cannot drift out of sync with the
		 * ids the optimize route will accept.
		 */
		/**
		 * Stream one optimization from the host half.
		 * @param body - the request payload.
		 * @param onDelta - called per received text delta.
		 * @param signal - aborts the run.
		 * @returns the final text and the model that produced it.
		 */
		async function stream(body, onDelta, signal) {
			var response = await fetch(OPTIMIZE_ROUTE, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(body),
				credentials: "same-origin",
				signal
			});
			if (!response.ok) {
				var detail = "";
				try {
					var failure = await response.json();
					detail = typeof failure.message === "string" ? failure.message : "";
				} catch {}
				throw new Error(detail !== "" ? detail : "请求失败（HTTP " + response.status + "）");
			}
			var reader = response.body.getReader();
			var decoder = new TextDecoder();
			var buffer = "";
			var finalText = "";
			var model = "";
			var usage = null;
			while (true) {
				var _ref = await reader.read(), done = _ref.done, value = _ref.value;
				if (done) break;
				buffer += decoder.decode(value, { stream: true });
				var lines = buffer.split("\n");
				buffer = lines.pop() ?? "";
				for (var _i = 0, _lines = lines; _i < _lines.length; _i++) {
					var line = _lines[_i];
					if (line.trim() === "") continue;
					var event = void 0;
					try {
						event = JSON.parse(line);
					} catch {
						continue;
					}
					if (event.type === "delta") {
						finalText += event.text;
						onDelta(event.text);
					} else if (event.type === "error") {
						throw new Error(event.message || "优化失败");
					} else if (event.type === "done") {
						finalText = event.text;
						model = event.model || "";
						usage = event.usage && typeof event.usage === "object" ? event.usage : null;
					}
				}
			}
			if (finalText.trim() === "") throw new Error("模型没有返回可用内容。");
			return {
				text: finalText,
				model,
				usage
			};
		}
		/**
		 * One non-streaming call: ask the host to find the parameterisable spans in a
		 * finished prompt. The host answers with the parsed list AND the templated
		 * text, because substituting the spans needs the occurrence arithmetic that
		 * lives server-side; a wrong offset there would silently rewrite the prompt.
		 * @param promptContent - the text to analyse.
		 * @param pin - optional `{ provider, model }` override.
		 * @param signal - aborts the request.
		 * @returns `{ variables, summary, templated, model }`.
		 */
		async function extractVariables(promptContent, route, signal) {
			var body = { promptContent };
			if (route !== null) {
				body.provider = route.provider;
				body.model = route.model;
				if (typeof route.reasoningEffort === "string" && route.reasoningEffort !== "") body.reasoningEffort = route.reasoningEffort;
			}
			var response = await fetch(EXTRACT_ROUTE, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(body),
				credentials: "same-origin",
				signal
			});
			var payload = void 0;
			try {
				payload = await response.json();
			} catch {}
			if (!response.ok) {
				var detail = payload && typeof payload.message === "string" ? payload.message : "";
				throw new Error(detail !== "" ? detail : "提取失败（HTTP " + response.status + "）");
			}
			return payload;
		}
		//#endregion
		//#region view.js
		/**
		 * The composer seat beside the model selector, and the panel it opens.
		 *
		 * Reads and writes the draft through the slot's own session props, so the
		 * button always acts on the composer it is rendered in — including a
		 * subagent composer — without holding a session id of its own.
		 * @param props - the session slot props (`useInput`, `inputActions`).
		 */
		function PromptPolish(props) {
			ensureStyle();
			var useInput = props.useInput;
			var inputActions = props.inputActions;
			var useProjection = props.useProjection;
			/** The conversation's own model selection; null when the host does not expose it. */
			var sessionModelProjection = typeof useProjection === "function" ? useProjection("modelSelection") : null;
			var useSessions = props.useSessions;
			/** Workspace of this session, so project-local DSH skills are listed too. */
			var sessionCwd = typeof useSessions === "function" ? useSessions(function(state) {
				if (state === null || typeof state !== "object" || state.byId === null || typeof state.byId !== "object") return void 0;
				var session = state.byId[props.sessionId];
				return session !== null && typeof session === "object" && typeof session.cwd === "string" ? session.cwd : void 0;
			}) : void 0;
			var draft = typeof useInput === "function" ? useInput(function(state) {
				return state.draft;
			}) : "";
			var draftRef = useRef(draft);
			draftRef.current = draft;
			var _s1 = useState(false), open = _s1[0], setOpen = _s1[1];
			var _s2 = useState("system"), mode = _s2[0], setMode = _s2[1];
			var _sp = useState(readPinned), pinnedT = _sp[0], setPinnedT = _sp[1];
			var _s2b = useState(""), templateId = _s2b[0], setTemplateId = _s2b[1];
			var _s3 = useState(""), feedback = _s3[0], setFeedback = _s3[1];
			var _s4 = useState(""), result = _s4[0], setResult = _s4[1];
			var _s5 = useState("idle"), status = _s5[0], setStatus = _s5[1];
			var _s6 = useState(""), error = _s6[0], setError = _s6[1];
			var _s7 = useState(""), modelUsed = _s7[0], setModelUsed = _s7[1];
			var _s9 = useState(null), anchor = _s9[0], setAnchor = _s9[1];
			/** User-dragged/resized panel geometry; null = follow the anchor button
			 * default. Kept in memory only: every open starts from the fixed
			 * initial size (user request), manual moves/resizes are transient. */
			var _sg = useState(null), geo = _sg[0], setGeo = _sg[1];
			var GEO_KEY = "dsh.prompt-polish/panel-geo";
			var clampGeo = function(g) {
				var vw = window.innerWidth, vh = window.innerHeight;
				var w = Math.min(Math.max(g.w, 360), vw - 16);
				var h = Math.min(Math.max(g.h, 240), vh - 16);
				var x = Math.min(Math.max(g.x, 8), vw - w - 8);
				var y = Math.min(Math.max(g.y, 8), vh - h - 8);
				return { x: x, y: y, w: w, h: h };
			};
			var commitGeo = function(g) {
				setGeo(clampGeo(g));
			};
			/** Pointer-drag move (resize=false) or bottom-right resize (resize=true) of the panel. */
			var dragGeo = function(event, resize) {
				var el = panelRef.current;
				if (el === null || el === void 0) return;
				var rect = el.getBoundingClientRect();
				var sx = event.clientX, sy = event.clientY;
				var base = { x: rect.left, y: rect.top, w: rect.width, h: rect.height };
				var move = function(ev) {
					var dx = ev.clientX - sx, dy = ev.clientY - sy;
					commitGeo(resize ? { x: base.x, y: base.y, w: base.w + dx, h: base.h + dy } : { x: base.x + dx, y: base.y + dy, w: base.w, h: base.h });
				};
				var up = function() {
					window.removeEventListener("pointermove", move);
					window.removeEventListener("pointerup", up);
					el.style.userSelect = "";
				};
				el.style.userSelect = "none";
				window.addEventListener("pointermove", move);
				window.addEventListener("pointerup", up);
			};
			var resetGeo = function() {
				setGeo(null);
				try { localStorage.removeItem(GEO_KEY); } catch (e) { /* ignore */ }
			};
			var _s10 = useState(readPin), pin = _s10[0], setPin = _s10[1];
			var _s11 = useState(null), catalog = _s11[0], setCatalog = _s11[1];
			var _s11b = useState(null), catalogError = _s11b[0], setCatalogError = _s11b[1];
			/** Extraction result for the current output, or null when not extracted. */
			var _s12 = useState(null), vars = _s12[0], setVars = _s12[1];
			var _s13 = useState(false), extracting = _s13[0], setExtracting = _s13[1];
			/** Token usage reported by the stream's usage chunk; null when absent. */
			var _s14 = useState(null), usage = _s14[0], setUsage = _s14[1];
			/** Wall-clock ms of the last finished run; 0 until one finishes. */
			var _s15 = useState(0), elapsedMs = _s15[0], setElapsedMs = _s15[1];
			/** Transient "已复制" feedback on the result-area copy button. */
			var _s16 = useState(""), copied = _s16[0], setCopied = _s16[1];
			/** Whether the panel body is showing history instead of the live run. */
			var _s17 = useState(false), historyOpen = _s17[0], setHistoryOpen = _s17[1];
			/** Retained slot: superseded by the v2 store state right below. */
			var _s18 = useState(null), historyLegacy = _s18[0], setHistory = _s18[1];
			/** Id of the one expanded record, or "" when collapsed. */
			var _s19 = useState(0), openId = _s19[0], setOpenId = _s19[1];
			var _s20 = useState(""), wroteFlash = _s20[0], setWroteFlash = _s20[1];
			var flashTimerRef = useRef(null);
			var preDraftRef = useRef("");
			/**
			 * Draft text right after the most recent write-back. While the
			 * composer still matches it, the seat keeps a persistent undo
			 * affordance; a manual edit or the undo itself retires it.
			 */
			var lastWrittenRef = useRef("");
			/**
			 * The persisted history envelope (consent + entries), kept in state so
			 * consent changes and new runs re-render in the same tick they persist.
			 */
			var _s20 = useState(readHistoryStore), store = _s20[0], setStore = _s20[1];
			/** Consent card stays up until the user picks 开启/不保存. */
			var _s21 = useState(store.consent === "unknown"), consentOpen = _s21[0], setConsentOpen = _s21[1];
			/** Which chain the 对比 view walks, and whether it is open at all. */
			var _s22 = useState(""), chainView = _s22[0], setChainView = _s22[1];
			/** 对比's middle column: which version sits next to 原稿. */
			var _s23 = useState(""), cmpId = _s23[0], setCmpId = _s23[1];
			/** Skill presets: local selection + custom instruction sets. */
			var _sk1 = useState(readSkillStore), skillStore = _sk1[0], setSkillStore = _sk1[1];
			/** Whether the panel body is showing the Skill settings view. */
			var _sk2 = useState(false), skillOpen = _sk2[0], setSkillOpen = _sk2[1];
			/** Full instructions of the selected DSH skill, keyed by name. */
			var _sk3 = useState(null), skillContent = _sk3[0], setSkillContent = _sk3[1];
			/** Retry tick for skill list/content reads. */
			var _sk4 = useState(0), skillReload = _sk4[0], setSkillReload = _sk4[1];
			var _sk5 = useState([]), skillsList = _sk5[0], setSkillsList = _sk5[1];
			var _sk6 = useState("idle"), skillsStatus = _sk6[0], setSkillsStatus = _sk6[1];
			var _sk7 = useState(""), skillsError = _sk7[0], setSkillsError = _sk7[1];
			var _sk8 = useState(null), skillEditor = _sk8[0], setSkillEditor = _sk8[1];
			var _sk9 = useState(""), skillFormError = _sk9[0], setSkillFormError = _sk9[1];
			/**
			 * Draft-quality scoring stays available (exported as __scoreDraft and kept
			 * under test); the visual design settled on the always-lit flame, so the
			 * hint state is computed only for the tooltip experiment, not the render.
			 */
			var hintLevel = scoreDraft(draft).level;
			/** The version chain 对比 walks; "" until the user opens it. */
			var chain = useMemo(function() {
				if (chainView === "") return [];
				return chainOf(store.entries, chainView);
			}, [chainView, store.entries]);
			/** 对比's middle column falls back to the newest version of the chain. */
			var cmpEntry = useMemo(function() {
				if (chain.length === 0) return null;
				for (var i = 0; i < chain.length; i++) if (chain[i].id === cmpId) return chain[i];
				return chain[chain.length - 1];
			}, [chain, cmpId]);
			/** 原稿 = the chain's first entry's input; 对比 needs at least one version. */
			var cmpOriginal = chain.length > 0 ? chain[0].input : "";
			var cmpAnalysis = useMemo(function() {
				if (cmpEntry === null) return null;
				return analyzeChange(cmpOriginal, cmpEntry.output);
			}, [cmpOriginal, cmpEntry]);
			/** Chain-level token sentence; honest when some runs lack usage. */
			var cmpUsage = useMemo(function() {
				var input = 0;
				var output = 0;
				var total = 0;
				var missing = 0;
				for (var i = 0; i < chain.length; i++) {
					var u = chain[i].usage;
					if (u && typeof u.inputTokens === "number" && typeof u.outputTokens === "number") {
						input += u.inputTokens;
						output += u.outputTokens;
						total += typeof u.totalTokens === "number" ? u.totalTokens : u.inputTokens + u.outputTokens;
					} else {
						missing++;
					}
				}
				if (chain.length === 0) return "";
				if (missing > 0) return "整条链共 " + missing + " 次未提供用量（部分模型不上报），其余 " + (input + output) + " tokens";
				return "整条链共 " + input + " 输入 + " + output + " 输出 = " + total + " tokens";
			}, [chain]);
			var seatRef = useRef(null);
			var panelRef = useRef(null);
			var abortRef = useRef(null);
			var extractRef = useRef(null);
			var copyTimerRef = useRef(null);
			/** Split "provider/model" into the pair the host half expects. */
			var pinned = useMemo(function() {
				var at = pin.indexOf("/");
				if (pin === "" || at <= 0) return null;
				return {
					provider: pin.slice(0, at),
					model: pin.slice(at + 1)
				};
			}, [pin]);
			/** The model this conversation currently uses (pending choice wins over last used). */
			var sessionModel = useMemo(function() {
				var p = sessionModelProjection;
				if (p === null || typeof p !== "object") return null;
				var selection = p.next ?? p.lastUsed;
				if (selection === null || typeof selection !== "object" || typeof selection.provider !== "string" || selection.provider === "" || typeof selection.model !== "string" || selection.model === "") return null;
				return selection;
			}, [sessionModelProjection]);
			/**
			 * Model route for polish/extraction: the panel's explicit pin wins,
			 * otherwise follow the conversation's current model (with its reasoning
			 * effort). The host falls back to the profile default when neither exists.
			 */
			var activeRoute = useMemo(function() {
				if (pinned !== null) return {
					provider: pinned.provider,
					model: pinned.model
				};
				if (sessionModel !== null) return {
					provider: sessionModel.provider,
					model: sessionModel.model,
					...(typeof sessionModel.reasoningEffort === "string" && sessionModel.reasoningEffort !== "" ? { reasoningEffort: sessionModel.reasoningEffort } : {})
				};
				return null;
			}, [pinned, sessionModel]);
			var skillSelected = skillStore.selected;
			var dshSkillKey = skillSelected !== null && skillSelected.kind === "dsh" ? "dsh:" + skillSelected.name : "";
			/** The resolved Skill preset for the next run, or null while unavailable. */
			var activeSkill = useMemo(function() {
				if (skillSelected === null) return null;
				if (skillSelected.kind === "custom") {
					for (var i = 0; i < skillStore.custom.length; i++) {
						if (skillStore.custom[i].id === skillSelected.id) return {
							kind: "custom",
							name: skillStore.custom[i].name,
							instructions: skillStore.custom[i].instructions
						};
					}
					return null;
				}
				if (skillContent !== null && skillContent.key === dshSkillKey && skillContent.status === "ready") return {
					kind: "dsh",
					name: skillContent.name,
					instructions: skillContent.instructions
				};
				return null;
			}, [skillSelected, skillStore.custom, skillContent, dshSkillKey]);
			var skillState = skillSelected === null ? "none" : activeSkill !== null ? "ready" : skillSelected.kind === "dsh" ? skillContent !== null && skillContent.key === dshSkillKey && skillContent.status === "error" ? "error" : "loading" : "missing";
			var skillError = skillState === "error" && skillContent !== null ? skillContent.error : "";
			/** Read the selected DSH skill's instructions whenever the selection/workspace changes. */
			useEffect(function() {
				if (skillSelected === null || skillSelected.kind !== "dsh") return;
				var key = "dsh:" + skillSelected.name;
				var cancelled = false;
				setSkillContent({
					key: key,
					name: skillSelected.name,
					instructions: "",
					status: "loading",
					error: ""
				});
				fetchSkillInstructions(skillSelected.name, sessionCwd, void 0).then(function(skill) {
					if (cancelled) return;
					var text = skill !== null && typeof skill === "object" && typeof skill.instructions === "string" ? skill.instructions : "";
					if (text.trim() === "") {
						setSkillContent({
							key: key,
							name: skillSelected.name,
							instructions: "",
							status: "error",
							error: "该 Skill 没有可用的正文内容。"
						});
					} else {
						setSkillContent({
							key: key,
							name: skillSelected.name,
							instructions: text,
							status: "ready",
							error: ""
						});
					}
				}, function(cause) {
					if (cancelled) return;
					setSkillContent({
						key: key,
						name: skillSelected.name,
						instructions: "",
						status: "error",
						error: cause instanceof Error ? cause.message : String(cause)
					});
				});
				return function() {
					cancelled = true;
				};
			}, [skillSelected, sessionCwd, skillReload]);
			/** Load the DSH skill list whenever the panel opens (and on retry). */
			useEffect(function() {
				if (!open) return;
				var cancelled = false;
				setSkillsStatus("loading");
				setSkillsError("");
				fetchSkills(sessionCwd, void 0).then(function(list) {
					if (cancelled) return;
					setSkillsList(list);
					setSkillsStatus("ready");
				}, function(cause) {
					if (cancelled) return;
					setSkillsList([]);
					setSkillsStatus("error");
					setSkillsError(cause instanceof Error ? cause.message : String(cause));
				});
				return function() {
					cancelled = true;
				};
			}, [open, sessionCwd, skillReload]);
			var updateSkillStore = useCallback(function(updater) {
				setSkillStore(function(prev) {
					var next = updater(prev);
					writeSkillStore(next);
					return next;
				});
			}, []);
			var selectSkill = useCallback(function(selection) {
				updateSkillStore(function(prev) {
					return {
						selected: selection,
						custom: prev.custom
					};
				});
			}, [updateSkillStore]);
			var saveSkillEditor = function() {
				if (skillEditor === null) return;
				var name = skillEditor.name.trim();
				if (name === "") {
					setSkillFormError("请填写 Skill 设定名称。");
					return;
				}
				if (skillEditor.instructions.trim() === "") {
					setSkillFormError("请填写 Skill 设定的写作要求。");
					return;
				}
				if (skillEditor.instructions.length > SKILL_INSTRUCTIONS_MAX) {
					setSkillFormError("写作要求不能超过 " + SKILL_INSTRUCTIONS_MAX + " 个字符。");
					return;
				}
				setSkillFormError("");
				var id = skillEditor.id !== "" ? skillEditor.id : newSkillId();
				var entry = {
					id: id,
					name: name.slice(0, SKILL_NAME_MAX),
					instructions: skillEditor.instructions
				};
				updateSkillStore(function(prev) {
					var custom = prev.custom.slice();
					var found = false;
					for (var i = 0; i < custom.length; i++) {
						if (custom[i].id === id) {
							custom[i] = entry;
							found = true;
							break;
						}
					}
					if (!found) custom.push(entry);
					if (custom.length > SKILL_CUSTOM_MAX) custom = custom.slice(custom.length - SKILL_CUSTOM_MAX);
					return {
						selected: {
							kind: "custom",
							id: id
						},
						custom: custom
					};
				});
				setSkillEditor(null);
			};
			var deleteCustomSkill = function(id) {
				if (typeof window !== "undefined" && typeof window.confirm === "function" && !window.confirm("删除这个自定义 Skill 设定？")) return;
				updateSkillStore(function(prev) {
					var custom = prev.custom.filter(function(p) {
						return p.id !== id;
					});
					var selected = prev.selected !== null && prev.selected.kind === "custom" && prev.selected.id === id ? null : prev.selected;
					return {
						selected: selected,
						custom: custom
					};
				});
				if (skillEditor !== null && skillEditor.id === id) setSkillEditor(null);
			};
			/** Load the picker once per session; a failure just leaves it empty. */
			/**
			 * Fetched on mount, not on first open: the seat's click also starts a run in
			 * the same tick, and that run needs a template. Waiting for the panel would
			 * make the very first click fail with "catalog not loaded" for no reason.
			 */
			useEffect(function() {
				if (catalog !== null) return;
				var cancelled = false;
				var attempt = 0;
				var timer = 0;
				var tryLoad = function() {
					loadCatalog().then(function(data) {
						if (cancelled) return;
						setCatalogError(null);
						setCatalog(data);
					}, function(err) {
						if (cancelled) return;
						attempt += 1;
						setCatalogError(err instanceof Error ? err.message : String(err));
						if (attempt < 6) timer = window.setTimeout(tryLoad, Math.min(15000, 1000 * Math.pow(2, attempt)));
					});
				};
				tryLoad();
				return function() {
					cancelled = true;
					window.clearTimeout(timer);
				};
			}, [catalog, open]);
			/** Templates the server offers for the selected `optimizationMode`. */
			var family = useMemo(function() {
				var list = catalog === null || catalog.templates === void 0 ? [] : catalog.templates;
				return list.filter(function(entry) {
					return entry.optimizationMode === mode;
				});
			}, [catalog, mode]);
			/** Falls back to the family's first entry so a stale id never blocks a run. */
			var template = useMemo(function() {
				for (var i = 0; i < family.length; i++) {
					if (family[i].id === templateId) return family[i];
				}
				return family.length > 0 ? family[0] : null;
			}, [family, templateId]);
			/** The text a run should optimize: the draft, or the last result when iterating. */
			var sourceFor = useCallback(function(nextMode) {
				if (nextMode === "iterate" && result !== "") return result;
				return draftRef.current ?? "";
			}, [result]);
			var place = useCallback(function() {
				var seat = seatRef.current;
				if (seat === null) return;
				var box = seat.getBoundingClientRect();
				var width = Math.min(560, window.innerWidth - 24);
				var left = Math.max(12, Math.min(box.left - 8, window.innerWidth - width - 12));
				var bottom = Math.max(12, window.innerHeight - box.top + 8);
				/** Keep the panel fully on-screen even when the seat rect is
				 * degenerate (hidden/collapsed) or the window shrank: cap `bottom`
				 * so panel top stays >= 8px at the panel's maximum height. */
				var bottomCap = Math.max(12, window.innerHeight - Math.min(window.innerHeight * 0.66, 560) - 8);
				if (bottom > bottomCap) bottom = bottomCap;
				setAnchor({
					left,
					width,
					bottom
				});
			}, []);
			/** Auto-grow height lives in CSS only: `.pp-panel{max-height:min(66vh,560px)}`
			 * caps the panel while `height:auto` lets it grow with content. The geo
			 * (manual-resize) branch overrides both with the user's own w/h, so auto
			 * growth never fights a manual size. */
			var PANEL_MAX_HEIGHT = "min(66vh, 560px)";
			/**
			 * Native select popups follow the <select>'s computed `color-scheme`,
			 * not the CSS-variable theme. Re-assert dark/light on the panel AND
			 * on every select inside it after every render, so re-renders, theme
			 * switches and later-mounted selects can never ship an OS-light popup
			 * over the themed panel.
			 */
			useEffect(function() {
				if (!open) return;
				var panelEl = panelRef.current;
				if (panelEl === null) return;
				var panelCs = getComputedStyle(panelEl);
				var panelBg = panelCs.getPropertyValue("--dsw-alias-bg-overlay") || panelCs.getPropertyValue("--dsw-alias-bg-base") || "";
				var scheme = isDarkColor(panelBg) ? "dark" : "light";
				panelEl.style.colorScheme = scheme;
				var selNodes = panelEl.querySelectorAll("select");
				for (var selIndex = 0; selIndex < selNodes.length; selIndex++) selNodes[selIndex].style.colorScheme = scheme;
			});
			useEffect(function() {
				if (!open) return;
				place();
				var onMove = function() {
					place();
				};
				var onKey = function(event) {
					if (event.key === "Escape") close();
				};
				function close() {
					setOpen(false);
					setSkillOpen(false);
				}
				window.addEventListener("resize", onMove);
				window.addEventListener("keydown", onKey);
				return function() {
					window.removeEventListener("resize", onMove);
					window.removeEventListener("keydown", onKey);
				};
			}, [open, place]);
			/** Keep a manually-saved geometry inside the current viewport when the
			 * window is resized (otherwise a maximized-window drag lands off-screen
			 * after restoring the window). */
			useEffect(function() {
				if (!open || geo === null) return;
				var onResize = function() {
					setGeo(function(cur) {
						return cur === null ? null : clampGeo(cur);
					});
				};
				window.addEventListener("resize", onResize);
				return function() {
					window.removeEventListener("resize", onResize);
				};
			}, [open, geo]);
			/** Every open starts from the fixed initial size: a transient manual
			 * geometry is dropped when the panel closes. */
			useEffect(function() {
				if (!open) setGeo(null);
			}, [open]);
			var stop = useCallback(function() {
				if (abortRef.current !== null) abortRef.current.abort();
			}, []);
			useEffect(function() {
				return stop;
			}, [stop]);
			var run = useCallback(function(nextMode, nextTemplate, inPlace) {
				if (nextTemplate === null) {
					setError(catalogError === null || catalogError === "" ? "模板目录还没载入，请稍后重试。" : "模板目录还没载入（" + catalogError + "），正在自动重试，也可关掉面板重开。");
					return;
				}
				var source = sourceFor(nextMode);
				if (inPlace) preDraftRef.current = source;
				if (typeof source !== "string" || source.trim() === "") {
					setError("输入框里还没有内容可润色。");
					setResult("");
					return;
				}
				if (nextMode === "iterate" && feedback.trim() === "") {
					setError("迭代优化要先填改进意见。");
					setResult("");
					return;
				}
				if (SKILL_UI_ENABLED && skillState === "loading") {
					setError("Skill 设定还在读取中，请稍候再试。");
					setResult("");
					return;
				}
				if (SKILL_UI_ENABLED && skillState === "error") {
					setError("Skill 设定读取失败：" + (skillError || "未知错误") + "。请在 Skill 设定里重试，或改选其他设定。");
					setResult("");
					return;
				}
				if (skillState === "missing") {
					setError("所选的自定义 Skill 设定已不存在，请在 Skill 设定里重新选择。");
					setResult("");
					return;
				}
				setError("");
				setResult("");
				setModelUsed("");
				setVars(null);
				setUsage(null);
				setElapsedMs(0);
				setHistoryOpen(false);
				setStatus("running");
				if (!inPlace) setOpen(true);
				var startedAt = Date.now();
				var controller = new AbortController();
				abortRef.current = controller;
				var carried = "";
				/**
				 * Delta batching. One `setResult` per token re-rendered the whole panel
				 * per token (bench: 300 deltas → 310 renders); a reasoning model at
				 * 50-100 tok/s turns that into visible stutter. Flush at most every
				 * 60ms instead — still far faster than the eye reads — and let the
				 * terminal handlers write the exact final text unconditionally, so
				 * throttling can never cost accuracy or strand the tail on abort.
				 */
				var flushTimer = null;
				var dropFlush = function() {
					if (flushTimer !== null) {
						clearTimeout(flushTimer);
						flushTimer = null;
					}
				};
				/**
				 * The wire is upstream's `OptimizationRequest`, not a bag of template
				 * variables: `targetPrompt` is always the text being optimized, and the
				 * iterate family names its two extra inputs explicitly. Which slot each
				 * template reads is the server's business — it renders the template.
				 */
				var body = {
					optimizationMode: nextMode,
					targetPrompt: source,
					templateId: nextTemplate.id
				};
				if (nextMode === "iterate") {
					body.lastOptimizedPrompt = result !== "" ? result : source;
					body.iterateInput = feedback;
				}
				if (activeRoute !== null) {
					body.provider = activeRoute.provider;
					body.model = activeRoute.model;
					if (typeof activeRoute.reasoningEffort === "string" && activeRoute.reasoningEffort !== "") body.reasoningEffort = activeRoute.reasoningEffort;
				}
				if (SKILL_UI_ENABLED && activeSkill !== null) {
					body.skill = {
						name: activeSkill.name,
						instructions: activeSkill.instructions
					};
				}
				stream(body, function(text) {
					carried += text;
					if (flushTimer === null) {
						flushTimer = setTimeout(function() {
							flushTimer = null;
							setResult(carried);
						}, 60);
					}
				}, controller.signal).then(function(out) {
					dropFlush();
					setResult(out.text);
					setModelUsed(out.model);
					setUsage(out.usage);
					setElapsedMs(Date.now() - startedAt);
					setStatus("done");
					/**
					 * TRAE-style in-place mode: the polished text lands straight back
					 * in the composer and the panel stays shut; the seat flashes
					 * 已写回 for a moment so the write-back is visible without a panel.
					 */
					if (inPlace && inputActions !== void 0 && typeof inputActions.setDraft === "function") {
						inputActions.setDraft(out.text);
						lastWrittenRef.current = out.text;
						if (flashTimerRef.current !== null) clearTimeout(flashTimerRef.current);
						setWroteFlash("1");
						flashTimerRef.current = setTimeout(function() {
							flashTimerRef.current = null;
							setWroteFlash("");
						}, 1800);
					}
					/**
					 * A finished run becomes a version: granted persists it, unknown
					 * raises the consent card and keeps the run in memory only, declined
					 * keeps nothing. Iterating a previous version links parent/root so
					 * 对比 and 删除整条链 operate on the real chain.
					 */
					var entry = {
						id: newEntryId(),
						at: Date.now(),
						mode: nextMode,
						template: nextTemplate.label || nextTemplate.id,
						templateId: nextTemplate.id,
						model: out.model,
						input: clip(source),
						output: clip(out.text),
						usage: out.usage !== null && out.usage !== void 0 ? { inputTokens: out.usage.inputTokens, outputTokens: out.usage.outputTokens, totalTokens: out.usage.totalTokens } : void 0,
						elapsedMs: Date.now() - startedAt,
						source: "run"
					};
					if (baseEntry !== null && nextMode === "iterate") {
						entry.parentId = baseEntry.id;
						entry.rootId = baseEntry.rootId;
					} else {
						entry.parentId = null;
						entry.rootId = entry.id;
						lastRunIdRef.current = entry.id;
					}
					if (store.consent === "granted") {
						var nextStore = appendEntry(store, entry);
						writeHistoryStore(nextStore);
						setStore(nextStore);
					} else if (store.consent === "unknown") {
						/** Hold the pending entry aside; it lands on disk only if granted. */
						pendingEntryRef.current = entry;
						setConsentOpen(true);
					}
				}, function(cause) {
					dropFlush();
					if (controller.signal.aborted) {
						/** A stopped run keeps whatever already arrived, tail included. */
						if (carried !== "") {
							setResult(carried);
							setElapsedMs(Date.now() - startedAt);
						}
						setStatus(carried !== "" ? "done" : "idle");
						return;
					}
					if (carried !== "") setResult(carried);
					setElapsedMs(Date.now() - startedAt);
					setError(cause instanceof Error ? cause.message : String(cause));
					setStatus("error");
				}).finally(function() {
					if (abortRef.current === controller) abortRef.current = null;
				});
			}, [feedback, result, sourceFor, pinned, activeRoute, activeSkill, skillState, skillError, store, baseEntry, inputActions]);
			var choose = useCallback(function(nextMode) {
				setMode(nextMode);
				setError("");
				var list = catalog === null || catalog.templates === void 0 ? [] : catalog.templates.filter(function(entry) {
					return entry.optimizationMode === nextMode;
				});
				/**
				 * First pick is the server's documented default for the family
				 * (`catalog.defaults`, e.g. 专业优化 for user prompts per the upstream
				 * quick-start), falling back to list order — never a client-side
				 * hardcoded id, so the server stays the single source of truth.
				 */
				var preferred = catalog !== null && catalog.defaults !== void 0 ? catalog.defaults[nextMode] : void 0;
				var next = null;
				if (typeof preferred === "string") {
					for (var i = 0; i < list.length; i++) {
						if (list[i].id === preferred) {
							next = list[i];
							break;
						}
					}
				}
				if (next === null && list.length > 0) next = list[0];
				setTemplateId(next === null ? "" : next.id);
				// Iterate needs the revision note first, so it waits for the run button.
				if (nextMode !== "iterate" && next !== null) run(nextMode, next);
			}, [run, catalog]);
			/**
			 * 默认模板钉住：锁头按钮钉住/取消钉住当前选中的模板；钉住模板即钉住其
			 * 所属模式族。钉住状态在打开面板/就地润色时优先于会话内最近选择。
			 */
			var togglePinTemplate = useCallback(function() {
				var id = template === null ? "" : template.id;
				if (id === "") return;
				var next = pinnedT === id ? "" : id;
				setPinnedT(next);
				writePinned(next);
			}, [pinnedT, template]);
			/** 取消钉住：默认回落到族首项/服务器默认；与钉住当前模板分开，避免误改钉。 */
			var clearPinned = useCallback(function() {
				setPinnedT("");
				writePinned("");
			}, []);
			/** The pinned template object, or null while the catalog is unavailable. */
			var pinnedTemplate = useMemo(function() {
				if (pinnedT === "" || catalog === null || catalog.templates === void 0) return null;
				for (var i = 0; i < catalog.templates.length; i++) {
					if (catalog.templates[i].id === pinnedT) return catalog.templates[i];
				}
				return null;
			}, [pinnedT, catalog]);
			/**
			 * 钉住模板是重启后的起点选择：目录首次可用时应用一次；之后会话内
			 * 的切换优先，直到下次打开面板（打开时有意重置回钉住）。
			 */
			var pinInitRef = useRef(false);
			useEffect(function() {
				if (pinInitRef.current || catalog === null || pinnedT === "" || pinnedTemplate === null) return;
				pinInitRef.current = true;
				setMode(pinnedTemplate.optimizationMode);
				setTemplateId(pinnedTemplate.id);
			}, [catalog, pinnedT, pinnedTemplate]);
			/** A pinned id the server no longer knows is retired automatically. */
			useEffect(function() {
				if (pinnedT === "" || catalog === null || catalog.templates === void 0) return;
				var found = false;
				for (var i = 0; i < catalog.templates.length; i++) {
					if (catalog.templates[i].id === pinnedT) {
						found = true;
						break;
					}
				}
				if (!found) {
					setPinnedT("");
					writePinned("");
				}
			}, [pinnedT, catalog]);
			/** Picking another template in the same family re-runs, like the tabs do. */
			var pickTemplate = useCallback(function(entry) {
				setTemplateId(entry.id);
				setError("");
				if (mode !== "iterate") run(mode, entry);
			}, [mode, run]);
			var accept = useCallback(function() {
				if (result === "" || inputActions === void 0) return;
				preDraftRef.current = draftRef.current;
				lastWrittenRef.current = result;
				inputActions.setDraft(result);
				setOpen(false);
				setResult("");
				setVars(null);
				setStatus("idle");
			}, [inputActions, result]);
			/**
			 * TRAE-style undo: after an in-place write-back this puts the original
			 * draft back, so a one-click optimize is never a one-way door.
			 */
			var undoInPlace = useCallback(function() {
				if (inputActions !== void 0 && typeof inputActions.setDraft === "function") inputActions.setDraft(preDraftRef.current);
				lastWrittenRef.current = "";
				if (flashTimerRef.current !== null) {
					clearTimeout(flashTimerRef.current);
					flashTimerRef.current = null;
				}
				setWroteFlash("");
			}, [inputActions]);
			useEffect(function() {
				return function() {
					if (flashTimerRef.current !== null) clearTimeout(flashTimerRef.current);
				};
			}, []);
			/**
			 * Write the result back and submit it in one go.
			 *
			 * Calling `submit()` immediately after `setDraft()` is safe: the draft write
			 * is a discrete Lexical update, which flushes its update listener — and with
			 * it `projection.clipboardText`, the field `submit()` reads — before returning.
			 * `submit()` takes the composer's normal Enter path, so while a turn is
			 * running the message queues instead of interrupting it.
			 */
			var send = useCallback(function() {
				if (result === "" || inputActions === void 0) return;
				preDraftRef.current = draftRef.current;
				lastWrittenRef.current = result;
				inputActions.setDraft(result);
				inputActions.submit();
				setOpen(false);
				setResult("");
				setVars(null);
				setStatus("idle");
			}, [inputActions, result]);
			/**
			 * Ask the host which spans of the current output are parameterisable. Its
			 * own call with its own template — not a mode of the optimizer, matching
			 * upstream's separate `VariableExtractionService`.
			 */
			var extract = useCallback(function() {
				if (result === "" || extracting) return;
				setError("");
				setVars(null);
				setExtracting(true);
				var controller = new AbortController();
				extractRef.current = controller;
				extractVariables(result, activeRoute, controller.signal).then(function(out) {
					setVars(out);
				}, function(cause) {
					if (controller.signal.aborted) return;
					setError(cause instanceof Error ? cause.message : String(cause));
				}).finally(function() {
					setExtracting(false);
					if (extractRef.current === controller) extractRef.current = null;
				});
			}, [result, activeRoute, extracting]);
			/**
			 * Write the slot-substituted text back. Deliberately does not send: a
			 * templated prompt is a draft with holes, and the point of extracting
			 * variables is to keep editing it.
			 */
			var applyTemplate = useCallback(function() {
				if (vars === null || typeof vars.templated !== "string" || inputActions === void 0) return;
				preDraftRef.current = draftRef.current;
				lastWrittenRef.current = vars.templated;
				inputActions.setDraft(vars.templated);
				setOpen(false);
				setResult("");
				setVars(null);
			}, [inputActions, vars]);
			/**
			 * Copy the finished result to the clipboard — the doc-level 「优化并复制
			 * 结果」 action: upstream's result workspace carries its own copy button,
			 * and this one touches neither the draft nor the send queue. Purely
			 * additive; falls back to the legacy execCommand path for renderers
			 * without the async Clipboard API.
			 */
			/**
			 * Copy any text to the clipboard; `flash` names which button should
			 * briefly show 已复制 ✓. Falls back to the legacy execCommand path for
			 * renderers without the async Clipboard API.
			 */
			var copyText = useCallback(function(text, flash) {
				if (typeof text !== "string" || text === "") return;
				var mark = function() {
					setCopied(flash);
					if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
					copyTimerRef.current = setTimeout(function() {
						copyTimerRef.current = null;
						setCopied("");
					}, 1500);
				};
				var fail = function() {
					setError("复制到剪贴板失败，请手动选中结果文本复制。");
				};
				var legacy = function() {
					try {
						var ta = document.createElement("textarea");
						ta.value = text;
						ta.style.position = "fixed";
						ta.style.opacity = "0";
						document.body.appendChild(ta);
						ta.select();
						var ok = document.execCommand("copy");
						document.body.removeChild(ta);
						if (ok) mark();
						else fail();
					} catch {
						fail();
					}
				};
				if (typeof navigator !== "undefined" && navigator.clipboard !== void 0 && typeof navigator.clipboard.writeText === "function") {
					navigator.clipboard.writeText(text).then(mark, legacy);
				} else {
					legacy();
				}
			}, []);
			var copyResult = useCallback(function() {
				copyText(result, "result");
			}, [copyText, result]);
			/** 开启本机历史：之前的记录（含授权前那次）一起落盘。 */
			var grantConsent = useCallback(function() {
				var base = pendingEntryRef.current !== null ? appendEntry(store, pendingEntryRef.current) : store;
				pendingEntryRef.current = null;
				var nextStore = { schemaVersion: HISTORY_SCHEMA, consent: "granted", entries: pruneEntries(base.entries) };
				writeHistoryStore(nextStore);
				setStore(nextStore);
				setConsentOpen(false);
			}, [store]);
			/** 不保存：清掉待定记录，之后也不再弹询问；历史视图里可重新开启。 */
			var declineConsent = useCallback(function() {
				pendingEntryRef.current = null;
				var nextStore = { schemaVersion: HISTORY_SCHEMA, consent: "declined", entries: [] };
				writeHistoryStore(nextStore);
				setStore(nextStore);
				setConsentOpen(false);
				setOpenId("");
				setChainView("");
			}, []);
			/** 删除单个版本：子版本上移一位，链条保持可走。 */
			var dropHistoryEntry = useCallback(function(id) {
				var next = dropEntry(store.entries, id);
				var nextStore = { schemaVersion: HISTORY_SCHEMA, consent: store.consent, entries: next };
				writeHistoryStore(nextStore);
				setStore(nextStore);
				if (openId === id) setOpenId("");
				if (chainView !== "" && chainOf(next, chainView).length === 0) setChainView("");
			}, [store, openId, chainView]);
			/** 清空全部：只清记录，不改授权状态。 */
			var wipeHistory = useCallback(function() {
				var nextStore = { schemaVersion: HISTORY_SCHEMA, consent: store.consent, entries: [] };
				writeHistoryStore(nextStore);
				setStore(nextStore);
				setOpenId("");
				setChainView("");
			}, [store]);
			/** 打开某条链的对比视图；中间列默认最新版本。 */
			var openCompare = useCallback(function(rootId) {
				setChainView(rootId);
				setCmpId("");
				setError("");
			}, []);
			/** 把历史里的某个版本写回输入框（不发送），面板收起。 */
			var restoreVersion = useCallback(function(entry) {
				if (inputActions === void 0 || typeof entry.output !== "string" || entry.output === "") return;
				preDraftRef.current = draftRef.current;
				lastWrittenRef.current = entry.output;
				inputActions.setDraft(entry.output);
				setOpen(false);
			}, [inputActions]);
			/**
			 * The version an iterate run builds on: the entry the panel last produced
			 * (matched by output), or the one restored from history. A fresh draft run
			 * starts a new chain.
			 */
			var baseEntry = useMemo(function() {
				if (result === "") return null;
				for (var j = store.entries.length - 1; j >= 0; j--) {
					if (store.entries[j].output === result) return store.entries[j];
				}
				return null;
			}, [result, store.entries]);
			var lastRunIdRef = useRef(null);
			/** The not-yet-persisted run waiting on the consent decision. */
			var pendingEntryRef = useRef(null);
			var busy = status === "running";
			/**
			 * The disable reason rides on the button itself — upstream's troubleshooting
			 * doc treats "为什么是灰的" as a first-class question, so a disabled control
			 * must name what is missing (empty draft / no feedback / catalog not loaded)
			 * instead of failing silently on click.
			 */
			var sourceNow = sourceFor(mode);
			var runBlock = template === null ? "模板目录还没载入" : typeof sourceNow !== "string" || sourceNow.trim() === "" ? "输入框里还没有内容可润色" : mode === "iterate" && feedback.trim() === "" ? "先填改进意见，再点开始迭代" : "";
			var canRun = runBlock === "";
			/** Doc-aligned result metadata: model, wall time, size, token usage. */
			var metaText = "";
			if (busy) {
				metaText = "生成中…";
			} else if (modelUsed !== "") {
				metaText = "模型 " + modelUsed;
				if (elapsedMs > 0) metaText += " · 耗时 " + (elapsedMs / 1000).toFixed(1) + "s";
				if (result !== "") metaText += " · " + result.length + " 字";
				if (usage !== null && typeof usage.inputTokens === "number" && typeof usage.outputTokens === "number") metaText += " · tok " + usage.inputTokens + "→" + usage.outputTokens;
			} else if (result !== "") {
				metaText = "已生成";
			}
			/**
			 * The seat rides the same theme tokens as the rest of the composer
			 * (ghost button at rest, subtle layer tint on hover/open, brand-tinted
			 * pulse while generating) so it no longer reads as a foreign element
			 * in light or dark themes.
			 */
			var undoAvailable = lastWrittenRef.current !== "" && draft === lastWrittenRef.current;
			var seat = h("span", {
				ref: seatRef,
				className: "pp-seatwrap",
				"data-open": open ? "1" : "0",
				"data-busy": busy ? "1" : "0",
				"data-tip": "优化您的输入"
			}, h("button", {
				type: "button",
				className: "pp-seat",
				title: "优化您的输入：有草稿时一键优化并写回输入框（Shift+点击打开润色面板）",
				"aria-haspopup": "dialog",
				"aria-expanded": open,
				onMouseDown: function(event) {
					event.preventDefault();
					event.stopPropagation();
				},
				onClick: function(event) {
					if (busy) {
						setOpen(function(v) {
							return !v;
						});
						return;
					}
					if (open) {
						setOpen(false);
						return;
					}
					setSkillOpen(false);
					/**
					 * TRAE-style one-click: with a draft in the composer, optimize it
					 * in place and write the result back (panel stays shut); with an
					 * empty composer, or Shift+click, open the full panel instead.
					 */
					var hasDraft = typeof draftRef.current === "string" && draftRef.current.trim() !== "";
					/** 钉住优先：seat 润色与打开面板都回到默认模板；会话内切换只改显示，
					 *  想用非默认模板跑一次就先点徽章 × 取消钉住。 */
					var effTemplate = pinnedTemplate !== null ? pinnedTemplate : template;
					var effMode = pinnedTemplate !== null ? pinnedTemplate.optimizationMode : mode;
					if (hasDraft && !(event && event.shiftKey)) {
						run(effMode, effTemplate, true);
						return;
					}
					if (pinnedTemplate !== null) {
						setMode(pinnedTemplate.optimizationMode);
						setTemplateId(pinnedTemplate.id);
					}
					setOpen(true);
				}
			}, h("span", {
				className: "pp-glyph",
				"aria-hidden": "true"
			}, busy ? "⋯" : wroteFlash !== "" ? "✓" : "✦"), h("span", null, busy ? "润色中" : wroteFlash !== "" ? "已写回" : "润色"), (wroteFlash !== "" || undoAvailable) && !busy ? h("button", {
				type: "button",
				className: "pp-btn pp-mini",
				title: "恢复上一次写回输入框之前的草稿",
				onMouseDown: function(event) {
					event.preventDefault();
					event.stopPropagation();
				},
				onClick: function(event) {
					event.stopPropagation();
					undoInPlace();
				}
			}, "撤销") : null));
			if (!open) return seat;
			/**
			 * Polish model picker. Empty value follows the conversation's current
			 * model (including its reasoning effort), which is the right default;
			 * the list exists so an image model in the conversation does not
			 * silently break polishing.
			 */
			var followModel = sessionModel !== null ? sessionModel : catalog !== null && catalog.current ? catalog.current : null;
			var followEffort = followModel !== null && typeof followModel.reasoningEffort === "string" && followModel.reasoningEffort !== "" ? followModel.reasoningEffort.charAt(0).toUpperCase() + followModel.reasoningEffort.slice(1) : "";
			var picker = h("select", {
				key: "pp-model",
				className: "pp-sel",
				value: pin,
				disabled: busy,
				title: "润色用哪个模型（默认跟随当前对话的模型）",
				onChange: function(event) {
					setPin(event.target.value);
					writePin(event.target.value);
				}
			}, h("option", {
				value: ""
			}, "跟随当前对话模型"), catalog === null ? null : catalog.groups.map(function(group) {
				return h("optgroup", {
					key: group.provider,
					label: group.name
				}, group.models.map(function(entry) {
					return h("option", {
						key: group.provider + "/" + entry.id,
						value: group.provider + "/" + entry.id
					}, entry.name);
				}));
			}));
			var modes = catalog === null || catalog.modes === void 0 ? [] : catalog.modes;
			/**
			 * Which template the chosen `optimizationMode` will use. Rendered even when
			 * the family holds one entry: showing the active template is information,
			 * and a family that gains templates needs no markup change.
			 */
			var tplSelect = h("select", {
				key: "pp-template",
				className: "pp-sel",
				value: template === null ? "" : template.id,
				disabled: busy || family.length === 0,
				title: pinnedT !== "" && template !== null && template.id !== pinnedT ? "当前选择：" + template.label + "；注意润色实际使用默认模板（徽章），除非取消钉住" : "使用哪个优化模板",
				onChange: function(event) {
					for (var i = 0; i < family.length; i++) {
						if (family[i].id === event.target.value) {
							pickTemplate(family[i]);
							return;
						}
					}
				}
			}, family.length === 0 ? h("option", { value: "" }, "无可用模板") : family.map(function(entry) {
				return h("option", { key: entry.id, value: entry.id }, entry.label + (pinnedT === entry.id ? "（默认）" : ""));
			}));
			var pinnedLabel = pinnedTemplate !== null ? pinnedTemplate.label : "";
			var pinnedSame = pinnedT !== "" && template !== null && template.id === pinnedT;
			var pinChip = h("span", { className: "pp-chipwrap" }, h("button", {
				key: "pp-pin-chip",
				type: "button",
				className: "pp-chip",
				"data-on": pinnedT !== "" ? "1" : "0",
				"aria-label": "默认模板徽章",
				title: pinnedT === "" ? "钉住当前模板为默认（重启/重开面板后回到它）" : "默认模板：" + (pinnedTemplate === null ? pinnedT : pinnedLabel) + "；点击取消钉住（不跳模板）",
				disabled: busy,
				onClick: function() {
					if (pinnedT !== "") {
						clearPinned();
						return;
					}
					togglePinTemplate();
				}
			}, pinnedT !== "" ? "🔒" : "🔓"));
			/**
			 * History view: one card per finished run, newest first. The collapsed
			 * head already answers "what did I polish when"; expanding shows the
			 * two things the user asked to be able to reread — the input at that
			 * time and the optimized output — plus per-record 复制 / 写回输入框 /
			 * 删除. Records survive reloads (localStorage), capped at 50.
			 */
			/** 授权卡：首次成功生成后、写入磁盘前问一次，只问这一次。 */
			var consentCard = h("div", { className: "pp-consent" }, h("p", null, "润色历史只保存在这台设备上：记录输入、结果、模型和 token 消耗，不上传。可随时在历史页清空或删除单条。"), h("div", { className: "pp-hrow" }, h("button", {
				type: "button", className: "pp-btn pp-mini", "data-primary": "1", title: "开始在本机保存润色历史", onClick: grantConsent
			}, "开启历史"), h("button", {
				type: "button", className: "pp-btn pp-mini", title: "不保存历史（也不会再询问；可在历史页重新开启）", onClick: declineConsent
			}, "不保存")));
			/**
			 * History view: consent card first when undecided, then one card per
			 * version, newest first. Expanded cards expose the run's tokens and the
			 * chain actions — 对比版本链 / 删除此版 / 删除整条链 — so the version
			 * story and its cleanup live where the versions live.
			 */
			var historyView = h("div", { className: "pp-body pp-hist" },
				(store.consent === "unknown" && store.entries.length > 0) || consentOpen ? consentCard : null,
				store.consent === "declined" ? h("div", { className: "pp-consent" }, h("p", null, "历史记录已关闭，本机没有保存任何润色内容。"), h("div", { className: "pp-hrow" }, h("button", { type: "button", className: "pp-btn pp-mini", title: "开始在本机保存润色历史", onClick: grantConsent }, "开启历史"))) : null,
				store.consent !== "declined" && store.entries.length === 0 ? h("p", { className: "pp-note" }, "还没有润色记录。每完成一次生成，这里会存一条：当时的输入、结果和 token 消耗，重启后也还在。") : null,
				store.entries.map(function(entry, index) {
					var on = openId === entry.id;
					var snippet = String(entry.input || "").replace(/\s+/g, " ").slice(0, 26);
					return h("div", {
						key: entry.id + "-" + index,
						className: "pp-hitem"
					}, h("div", {
						className: "pp-hhead",
						title: "展开看这次润色的输入、结果和 token 消耗",
						onClick: function() {
							setOpenId(on ? "" : entry.id);
						}
					}, h("span", { className: "pp-htime" }, formatWhen(entry.at)), h("span", { className: "pp-hwhat" }, (entry.template || "润色") + " · " + snippet + (snippet.length >= 26 ? "…" : "")), on ? null : h("button", {
						type: "button",
						className: "pp-btn pp-mini",
						title: "删除这一条记录（展开后还有更多操作）",
						onClick: function(event) {
							event.stopPropagation();
							dropHistoryEntry(entry.id);
						}
					}, "删除"), h("span", { className: "pp-harrow" }, on ? "收起 ▴" : "展开 ▾")), on ? h("div", { className: "pp-hbody" }, h("p", { className: "pp-hlabel" }, "当时的输入"), h("pre", { className: "pp-hpre" }, entry.input), h("p", { className: "pp-hlabel" }, "优化后的结果"), h("pre", { className: "pp-hpre" }, entry.output), h("p", { className: "pp-usage" }, usageText(entry.usage)), h("div", { className: "pp-hrow" }, h("button", {
						type: "button", className: "pp-btn pp-mini", title: "把这条结果复制到剪贴板",
						onClick: function() { copyText(entry.output, entry.id); }
					}, copied === entry.id ? "已复制 ✓" : "复制结果"), h("button", {
						type: "button", className: "pp-btn pp-mini", title: "把这条结果写回输入框（不发送，供你自己检查）",
						onClick: function() { restoreVersion(entry); }
					}, "写回输入框"), h("button", {
						type: "button", className: "pp-btn pp-mini", title: "原稿与各版本的并排对比，附本机结构分析",
						onClick: function() { openCompare(entry.rootId); }
					}, "对比版本链"), h("button", {
						type: "button", className: "pp-btn pp-mini", title: "删除这一条版本（它的下一条会接回上一版）",
						onClick: function() { dropHistoryEntry(entry.id); }
					}, "删除此版"), h("button", {
						type: "button", className: "pp-btn pp-mini", title: "删除这条链上的全部版本（含原稿）",
						onClick: function() { setStore({ schemaVersion: HISTORY_SCHEMA, consent: store.consent, entries: dropChain(store.entries, entry.rootId) }); writeHistoryStore({ schemaVersion: HISTORY_SCHEMA, consent: store.consent, entries: dropChain(store.entries, entry.rootId) }); if (chainView === entry.rootId) setChainView(""); }
					}, "删除整条链"))) : null);
				}), store.entries.length > 0 && store.consent === "granted" ? h("div", { className: "pp-hrow" }, h("button", {
					type: "button", className: "pp-btn pp-mini", title: "清空所有历史记录（授权保持不变）",
					onClick: wipeHistory
				}, "清空全部")) : null);
			/**
			 * 对比版本链：原稿 | 所选版本 | 最新版本，三列并排；窄面板自动叠放。
			 * 结构变化摘要是本机确定性计算（长度/行数/角色标记），不冒充模型判断。
			 */
			var compareView = cmpEntry === null ? null : h("div", { className: "pp-body" },
				h("div", { className: "pp-cmpbar" },
					h("button", { type: "button", className: "pp-btn pp-mini", title: "回到历史列表", onClick: function() { setChainView(""); } }, "← 历史"),
					h("span", { className: "pp-note", style: { margin: "0" } }, "对比版本链 · " + formatWhen(cmpEntry.at)),
					chain.length > 1 ? h("select", {
						className: "pp-sel", value: cmpEntry.id, style: { marginLeft: "auto", maxWidth: "180px" },
						title: "选中间列显示哪个版本", onChange: function(event) { setCmpId(event.target.value); }
					}, chain.map(function(entry, index) {
						return h("option", { key: entry.id, value: entry.id }, "v" + (index + 1) + " · " + formatWhen(entry.at));
					})) : null
				),
				h("div", { className: "pp-cmp", "data-stack": anchor !== null && anchor.width < 760 ? "1" : "0" },
					h("div", { className: "pp-ccol" }, h("div", { className: "pp-chead" }, h("span", { className: "pp-ctitle" }, "原稿"), h("span", { className: "pp-csize" }, cmpAnalysis.beforeChars + " 字")), h("pre", { className: "pp-cbody" }, cmpOriginal)),
					h("div", { className: "pp-ccol" }, h("div", { className: "pp-chead" }, h("span", { className: "pp-ctitle" }, "所选版本"), h("span", { className: "pp-csize" }, cmpAnalysis.afterChars + " 字")), h("pre", { className: "pp-cbody" }, cmpEntry.output)),
					h("div", { className: "pp-ccol" }, h("div", { className: "pp-chead" }, h("span", { className: "pp-ctitle" }, "最新版本"), h("span", { className: "pp-csize" }, (chain[chain.length - 1].output || "").replace(/\s+/g, "").length + " 字")), h("pre", { className: "pp-cbody" }, chain[chain.length - 1].output))
				),
				h("div", { className: "pp-csum" },
					h("b", null, "结构变化（本机分析）"), "：输入 " + cmpAnalysis.beforeChars + " 字 → " + cmpAnalysis.afterChars + " 字；新增 " + cmpAnalysis.addedLines + " 行，删除 " + cmpAnalysis.removedLines + " 行" + (cmpAnalysis.approximate ? "（超长文本按行数估算）" : "") + "。",
					cmpAnalysis.gained.length > 0 ? h("span", null, "补上了 " + cmpAnalysis.gained.join("、") + "。") : null,
					cmpAnalysis.lost.length > 0 ? h("span", null, "丢了 " + cmpAnalysis.lost.join("、") + "。") : null,
					cmpAnalysis.gained.length === 0 && cmpAnalysis.lost.length === 0 ? h("span", null, "目标/背景/约束/输出格式 的覆盖没有变化。") : null,
					h("span", null, cmpUsage)
				)
			);
			/** Live view's compact reminder of the active Skill preset. */
			var skillBar = null;
			if (SKILL_UI_ENABLED && skillSelected !== null) {
				var skillBarName = activeSkill !== null ? activeSkill.name : skillState === "loading" ? skillSelected.kind === "dsh" ? skillSelected.name + "（读取中…）" : "读取中…" : skillState === "error" ? skillSelected.name + "（读取失败）" : skillSelected.kind === "dsh" ? skillSelected.name : "未找到";
				skillBar = h("div", { className: "pp-skillbar" },
					h("span", null, "Skill 设定"),
					h("b", { title: activeSkill !== null ? activeSkill.name : skillBarName }, skillBarName),
					h("button", {
						type: "button",
						className: "pp-btn pp-mini",
						title: "更改润色 Skill 设定",
						onClick: function() {
							setSkillOpen(true);
							setHistoryOpen(false);
							setError("");
						}
					}, "更改")
				);
			}
			/** Skill settings view: pick a DSH skill or manage local custom presets. */
			var skillView = h("div", { className: "pp-body pp-skillview" },
				h("p", { className: "pp-note" }, "为润色选一个写作设定：所选 Skill 的说明会作为本次润色的要求一并交给模型，在下一次生成时生效；不会改动对话里的 Skill 或任务。"),
				h("div", { className: "pp-skillhead" },
					h("span", { className: "pp-skilltitle" }, "当前设定"),
					h("span", { className: "pp-spacer" }),
					h("span", { className: "pp-skilltag" }, skillSelected === null ? "未启用" : activeSkill !== null ? "已启用" : skillState === "loading" ? "读取中" : skillState === "error" ? "读取失败" : "未找到")
				),
				activeSkill !== null ? h("div", null,
					h("p", { className: "pp-skilltitle", style: { margin: "0 0 4px" } }, activeSkill.name),
					h("pre", { className: "pp-skillpre" }, activeSkill.instructions)
				) : null,
				skillState === "error" ? h("div", { className: "pp-err" }, "读取 Skill 失败：" + (skillError || "未知错误"), h("div", { className: "pp-hrow" }, h("button", {
					type: "button",
					className: "pp-btn pp-mini",
					onClick: function() {
						setSkillReload(function(v) {
							return v + 1;
						});
					}
				}, "重试"))) : null,
				h("div", { className: "pp-skilllist" }, h("button", {
					type: "button",
					className: "pp-skillitem",
					"data-on": skillSelected === null ? "1" : "0",
					onClick: function() {
						selectSkill(null);
						setSkillFormError("");
					}
				}, h("span", { className: "pp-skillname" }, "不使用 Skill 设定"), h("span", { className: "pp-skilldesc" }, "只按所选优化模板润色"))),
				skillFormError !== "" ? h("div", { className: "pp-err" }, skillFormError) : null,
				skillEditor !== null ? h("div", { className: "pp-skillform" },
					h("span", { className: "pp-skilltitle" }, skillEditor.id === "" ? "新建自定义 Skill 设定" : "编辑自定义 Skill 设定"),
					h("input", {
						className: "pp-input",
						type: "text",
						value: skillEditor.name,
						placeholder: "名称（例如：正式邮件）",
						maxLength: SKILL_NAME_MAX,
						onChange: function(event) {
							setSkillEditor({
								id: skillEditor.id,
								name: event.target.value,
								instructions: skillEditor.instructions
							});
						}
					}),
					h("textarea", {
						className: "pp-ta",
						value: skillEditor.instructions,
						placeholder: "写作要求与输出规范，支持 Markdown。例如：语气正式克制，不超过 200 字，先给结论再列理由，避免感叹号和口头禅。",
						maxLength: SKILL_INSTRUCTIONS_MAX,
						onChange: function(event) {
							setSkillEditor({
								id: skillEditor.id,
								name: skillEditor.name,
								instructions: event.target.value
							});
						}
					}),
					h("div", { className: "pp-hrow" },
						h("button", {
							type: "button",
							className: "pp-btn pp-mini",
							onClick: function() {
								setSkillEditor(null);
								setSkillFormError("");
							}
						}, "取消"),
						h("button", {
							type: "button",
							className: "pp-btn pp-mini",
							"data-primary": "1",
							onClick: saveSkillEditor
						}, "保存并选用")
					)
				) : null,
				h("div", { className: "pp-skillhead" },
					h("span", { className: "pp-skilltitle" }, "自定义设定"),
					h("span", { className: "pp-spacer" }),
					h("button", {
						type: "button",
						className: "pp-btn pp-mini",
						title: "新建一个保存在本机的润色写作设定",
						onClick: function() {
							setSkillEditor({
								id: "",
								name: "",
								instructions: ""
							});
							setSkillFormError("");
						}
					}, "新建")
				),
				skillStore.custom.length === 0 ? h("p", { className: "pp-note" }, "还没有自定义设定。新建后可以在这里选用、编辑或删除。") : null,
				h("div", { className: "pp-skilllist" }, skillStore.custom.map(function(preset) {
					var on = skillSelected !== null && skillSelected.kind === "custom" && skillSelected.id === preset.id;
					return h("div", { key: preset.id, className: "pp-skillrow" },
						h("button", {
							type: "button",
							className: "pp-skillitem",
							"data-on": on ? "1" : "0",
							onClick: function() {
								selectSkill({
									kind: "custom",
									id: preset.id
								});
								setSkillFormError("");
							}
						}, h("span", { className: "pp-skillname" }, preset.name), h("span", { className: "pp-skilldesc" }, preset.instructions.length > 160 ? preset.instructions.slice(0, 160) + "…" : preset.instructions)),
						h("span", { className: "pp-skillacts" },
							h("button", {
								type: "button",
								className: "pp-btn pp-mini",
								onClick: function() {
									setSkillEditor({
										id: preset.id,
										name: preset.name,
										instructions: preset.instructions
									});
									setSkillFormError("");
								}
							}, "编辑"),
							h("button", {
								type: "button",
								className: "pp-btn pp-mini",
								onClick: function() {
									deleteCustomSkill(preset.id);
								}
							}, "删除")
						)
					);
				})),
				h("div", { className: "pp-skillhead" },
					h("span", { className: "pp-skilltitle" }, "DSH Skill"),
					h("span", { className: "pp-spacer" }),
					h("button", {
						type: "button",
						className: "pp-btn pp-mini",
						title: "重新读取 Skill 列表",
						onClick: function() {
							setSkillReload(function(v) {
								return v + 1;
							});
						}
					}, skillsStatus === "loading" ? "载入中…" : "刷新")
				),
				skillsStatus === "loading" ? h("p", { className: "pp-note" }, "正在读取 Skill 列表……") : null,
				skillsStatus === "error" ? h("div", { className: "pp-err" }, skillsError || "读取 Skill 列表失败。") : null,
				skillsStatus === "ready" && skillsList.length === 0 ? h("p", { className: "pp-note" }, "当前没有可用的 DSH Skill。你仍可以在上方新建自定义 Skill 设定。") : null,
				h("div", { className: "pp-skilllist" }, skillsList.map(function(entry) {
					var on = skillSelected !== null && skillSelected.kind === "dsh" && skillSelected.name === entry.name;
					return h("button", {
						key: entry.name,
						type: "button",
						className: "pp-skillitem",
						"data-on": on ? "1" : "0",
						title: entry.whenToUse || entry.description || entry.name,
						onClick: function() {
							selectSkill({
								kind: "dsh",
								name: entry.name
							});
							setSkillFormError("");
						}
					}, h("span", { style: { display: "flex", alignItems: "center", gap: "6px", maxWidth: "100%", minWidth: 0 } }, h("span", { className: "pp-skillname" }, entry.name), entry.userInvocable === false ? h("span", { className: "pp-skilltag" }, "仅模型") : null), entry.description ? h("span", { className: "pp-skilldesc" }, entry.description) : null, entry.whenToUse && entry.whenToUse !== entry.description ? h("span", { className: "pp-skilldesc" }, entry.whenToUse) : null);
				}))
			);
			/** Panel header swaps to a Skill-settings title bar while that view is open. */
			var header = skillOpen ? h("div", { className: "pp-head" },
				h("span", { className: "pp-skilltitle" }, "Skill 设定"),
				h("span", { className: "pp-spacer" }),
				h("button", {
					type: "button",
					className: "pp-btn pp-mini",
					title: "返回润色",
					onClick: function() {
						setSkillOpen(false);
					}
				}, "返回"),
				h("button", {
					type: "button",
					className: "pp-x",
					title: "关闭",
					onClick: function() {
						setSkillOpen(false);
						setOpen(false);
					}
				}, "×")
			) : h("div", { className: "pp-head" }, h("div", { className: "pp-tabs" }, modes.length === 0 ? h("span", { className: "pp-tab", title: catalogError === null ? "正在载入模板目录…" : catalogError }, catalogError === null ? "载入中…" : "目录未载入：" + catalogError) : modes.map(function(entry) {
				return h("button", {
					key: entry.id,
					type: "button",
					className: "pp-tab",
					"data-on": mode === entry.id ? "1" : "0",
					title: "优化对象是" + entry.label,
					disabled: busy,
					onClick: function() {
						choose(entry.id);
					}
				}, entry.label);
			})), tplSelect, pinChip, h("span", { className: "pp-spacer" }), SKILL_UI_ENABLED ? h("button", {
				type: "button",
				className: "pp-btn pp-mini",
				"data-on": skillSelected !== null ? "1" : "0",
				title: skillSelected !== null ? "当前润色 Skill 设定：" + (activeSkill !== null ? activeSkill.name : skillSelected.kind === "dsh" ? skillSelected.name : "自定义设定") : "为润色选择一个 Skill 设定或自定义写作要求",
				onClick: function() {
					setSkillOpen(true);
					setHistoryOpen(false);
					setError("");
				}
			}, "Skill") : null, h("button", {
				type: "button",
				className: "pp-btn pp-mini",
				"data-on": historyOpen ? "1" : "0",
				title: historyOpen ? "收起历史，回到当前润色" : "查看历史的输入和优化结果（每次成功生成自动记一条）",
				onClick: function() {
					setHistoryOpen(!historyOpen);
					setError("");
				}
			}, "历史"), h("button", {
				type: "button",
				className: "pp-x",
				title: "关闭",
				onClick: function() {
					setSkillOpen(false);
					setOpen(false);
				}
			}, "×"));
			var panel = h("div", {
				ref: panelRef,
				className: "pp-panel pp-free",
				role: "dialog",
				"aria-label": "提示词润色",
				style: anchor === null ? {
					display: "none"
				} : geo !== null ? {
					left: geo.x,
					top: geo.y,
					width: geo.w,
					height: geo.h,
					maxWidth: "none",
					maxHeight: "none"
				} : {
					left: anchor.left,
					width: anchor.width,
					bottom: anchor.bottom,
					maxWidth: "none",
					maxHeight: PANEL_MAX_HEIGHT
				},
				onMouseDown: function(event) {
					event.stopPropagation();
				}
			}, h("div", {
				className: "pp-titlebar",
				title: "拖动空白处移动窗口；双击重置默认位置与大小",
				onPointerDown: function(event) {
					if (event.button !== 0) return;
					var t = event.target;
					if (t !== null && t !== void 0 && t.closest !== void 0 && t.closest("button,select,input,textarea,a,label")) return;
					event.preventDefault();
					dragGeo(event, false);
				},
				onDoubleClick: resetGeo
			}, header, pinnedT !== "" ? h("div", { className: "pp-mismatch" }, "默认：" + (pinnedTemplate !== null ? pinnedLabel : pinnedT) + "；聊天框「润色」使用该默认模板") : null), h("div", {
				className: "pp-resize",
				title: "拖动调整窗口大小",
				onPointerDown: function(event) {
					if (event.button !== 0) return;
					event.preventDefault();
					event.stopPropagation();
					dragGeo(event, true);
				}
			}), skillOpen ? skillView : historyOpen && chainView !== "" && compareView !== null ? compareView : historyOpen ? historyView : h("div", { className: "pp-body" }, skillBar, error !== "" ? h("div", { className: "pp-err" }, error) : null, (store.consent === "unknown" || consentOpen) && status === "done" ? consentCard : null, mode === "iterate" ? h("div", null, h("p", { className: "pp-note" }, "在当前版本上继续改进（必填：说明这次要改什么）"), h("textarea", {
				className: "pp-ta",
				value: feedback,
				placeholder: "例如：再简洁一些；补一个输出示例；把语气改成面向新手……",
				onChange: function(event) {
					setFeedback(event.target.value);
				}
			})) : null, result !== "" ? h("div", { className: "pp-outbar" }, h("button", {
				type: "button",
				className: "pp-btn pp-mini",
				title: "把润色结果复制到剪贴板（不改动输入框、不发送）",
				onClick: copyResult
			}, copied === "result" ? "已复制 ✓" : "复制草稿")) : null, result !== "" && !busy ? h("p", { className: "pp-usage" }, usageText(usage)) : null, h("div", { className: "pp-out", "data-placeholder": busy ? "正在生成……" : "还没有生成内容。" }, result, busy ? h("span", { className: "pp-caret" }) : null), extracting ? h("p", { className: "pp-note" }, "正在提取变量……") : null, vars !== null ? h("div", { className: "pp-vars" }, h("p", { className: "pp-note" }, vars.summary), h("ul", { className: "pp-vlist" }, (Array.isArray(vars.variables) ? vars.variables : []).map(function(entry, index) {
				return h("li", { key: `${entry.name}-${index}` }, h("code", null, `{{${entry.name}}}`), " = ", entry.value, entry.reason ? h("span", { className: "pp-vwhy" }, ` · ${entry.reason}`) : null);
			}))) : null), skillOpen || historyOpen ? null : h("div", { className: "pp-foot" }, picker, h("span", { className: "pp-spacer" }), busy ? h("button", {
				type: "button",
				className: "pp-btn",
				title: "停止本次生成（已生成的部分会保留）",
				onClick: stop
			}, "停止") : h("button", {
				type: "button",
				className: "pp-btn",
				/**
				 * Must not require a previous result: entering the 迭代优化 family with
				 * nothing generated yet would otherwise be a dead end, even though
				 * iterating falls back to the draft as its base text. Disabled only for
				 * a missing precondition, and then the title names it.
				 */
				disabled: !canRun,
				title: canRun ? "按当前模板生成一版新的" : runBlock,
				onClick: function() {
					run(mode, template);
				}
			}, result === "" ? "开始优化" : "重新生成"), result !== "" && !busy ? h("button", {
				type: "button",
				className: "pp-btn",
				title: "把润色结果写回输入框并直接发送（输入框忙时按回车语义排队）",
				onClick: send
			}, "发送草稿") : null, result !== "" && !busy ? h("button", {
				type: "button",
				className: "pp-btn",
				disabled: extracting,
				title: "让模型指出这份结果里哪些部分可以参数化（另一次调用，用上游的变量提取模板）",
				onClick: extract
			}, extracting ? "提取中…" : "提取变量") : null, vars !== null ? h("button", {
				type: "button",
				className: "pp-btn",
				/**
				 * The list and the substitution are separate outcomes: a span that no
				 * longer matches the text still leaves useful variable names, so the
				 * panel keeps them and disables only the write-back, naming why.
				 */
				disabled: typeof vars.templated !== "string",
				title: typeof vars.templated === "string" ? "把提取出的片段替换成 {{变量}} 占位并写回输入框，不发送" : vars.templatedError || "模型给出的位置对不上原文，无法套成模板。",
				onClick: applyTemplate
			}, "写回模板") : null, h("button", {
				type: "button",
				className: "pp-btn",
				"data-primary": "1",
				title: "把润色结果写回输入框，不发送，供你自己检查后再按回车",
				disabled: result === "" || busy,
				onClick: accept
			}, "替换草稿")));
			/**
			 * Portalling the overlay out of the slot is mandatory on DSH 0.2.2+:
			 * the docked composer is a CSS containment context, so a `position:
			 * fixed` child would otherwise be positioned (and clipped) against the
			 * composer instead of the viewport. Keeping the seat in the slot and
			 * the panel on <body> also leaves the click-outside test above correct.
			 */
			var overlay = createPortal !== null && typeof document !== "undefined" && document.body
				? createPortal(panel, document.body)
				: panel;
			return h("div", { style: { display: "contents" } }, seat, overlay);
		}
		//#endregion
		var inject = ["slots"];
		/**
		 * Register the composer seat. Automatic priority places the button into the
		 * compact-control row that renders immediately before the model selector.
		 * @param ctx - the plugin context.
		 */
		function apply(ctx) {
			ctx.effect(function() {
				return ctx.slots.inject("conversation.input.right", function() {
					return ctx.slots.register({
						name: "conversation.input.right",
						id: "prompt-polish",
						order: 5
					}, PromptPolish);
				});
			}, "prompt-polish: composer seat");
		}
		/** Exposed for the contract test: the new features are pure logic worth driving directly. */
		exports.__scoreDraft = scoreDraft;
		exports.__analyzeChange = analyzeChange;
		exports.__usageText = usageText;
		exports.PromptPolish = PromptPolish;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
