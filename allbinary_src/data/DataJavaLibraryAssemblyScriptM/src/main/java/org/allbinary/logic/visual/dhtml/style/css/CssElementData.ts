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
// package org.allbinary.logic.visual.dhtml.style.css

@global export class CssElementData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.style.css.CssElementData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CssElementData.jclinitDone) return;
        const jsaved = JThrowable.take(); CssElementData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CssElementData.jclinitDone = true;
        CssElementData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CssElementData | null = null;
    static get instance(): CssElementData | null {
        CssElementData.jclinit();
        return CssElementData.jv_instance;
    }
    static set instance(value: CssElementData | null) {
        CssElementData.jclinit();
        CssElementData.jv_instance = value;
    }
    static jclinit_instance(): void {
        CssElementData.jv_instance = new CssElementData().jinit_CssElementData_0();
    }
    NAME: string | null = null;

    jfields_CssElementData(): void {
    this.NAME = "CSS_ELEMENT_NAME";
    }
    

    static getInstance(): CssElementData | null {
        return CssElementData.instance;
    }
    

    jinit_CssElementData_0(): CssElementData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CssElementData();
        return this;
    }
}

