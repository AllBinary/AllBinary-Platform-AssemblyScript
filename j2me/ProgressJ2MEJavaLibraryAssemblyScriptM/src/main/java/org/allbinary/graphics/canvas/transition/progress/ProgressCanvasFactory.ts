/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.graphics.canvas.transition.progress
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.graphics.paint.PaintableInterface
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.string.StringUtil

@global export class ProgressCanvasFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.canvas.transition.progress.ProgressCanvasFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ProgressCanvasFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ProgressCanvasFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ProgressCanvasFactory.jclinitDone = true;
        ProgressCanvasFactory.jclinit_PROGRESS_FORM_SCREEN(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_PROGRESS_FORM_SCREEN: Object | null = null;
    static get PROGRESS_FORM_SCREEN(): Object | null {
        ProgressCanvasFactory.jclinit();
        return ProgressCanvasFactory.jv_PROGRESS_FORM_SCREEN;
    }
    static set PROGRESS_FORM_SCREEN(value: Object | null) {
        ProgressCanvasFactory.jclinit();
        ProgressCanvasFactory.jv_PROGRESS_FORM_SCREEN = value;
    }
    static jclinit_PROGRESS_FORM_SCREEN(): void {
        ProgressCanvasFactory.jv_PROGRESS_FORM_SCREEN = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }

    jinit_ProgressCanvasFactory_0(): ProgressCanvasFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ProgressCanvas | null {
        if (JThrowable.pending !== null) return null;
        if (ProgressCanvasFactory.PROGRESS_FORM_SCREEN == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new ProgressCanvas().jinit_ProgressCanvas_3(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE); if (JThrowable.pending !== null) return null; ProgressCanvasFactory.PROGRESS_FORM_SCREEN = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<ProgressCanvas | null>(ProgressCanvasFactory.PROGRESS_FORM_SCREEN);
    }
    

    static getLazyInstance(): PaintableInterface | null {
        if (JThrowable.pending !== null) return null;
        return NullPaintable.getInstance();
    }
}

