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
// package org.allbinary.logic.visual.dhtml.style

@global export class StylesData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.style.StylesData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StylesData.jclinitDone) return;
        const jsaved = JThrowable.take(); StylesData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StylesData.jclinitDone = true;
        StylesData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StylesData | null = null;
    static get instance(): StylesData | null {
        StylesData.jclinit();
        return StylesData.jv_instance;
    }
    static set instance(value: StylesData | null) {
        StylesData.jclinit();
        StylesData.jv_instance = value;
    }
    static jclinit_instance(): void {
        StylesData.jv_instance = new StylesData().jinit_StylesData_0();
    }
    NAME: string | null = null;

    jfields_StylesData(): void {
    this.NAME = "STYLES_NAME";
    }
    

    static getInstance(): StylesData | null {
        return StylesData.instance;
    }
    

    jinit_StylesData_0(): StylesData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_StylesData();
        return this;
    }
}

