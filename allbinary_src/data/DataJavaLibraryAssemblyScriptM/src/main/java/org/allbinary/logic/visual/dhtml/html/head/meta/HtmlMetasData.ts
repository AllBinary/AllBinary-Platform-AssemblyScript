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
// package org.allbinary.logic.visual.dhtml.html.head.meta

@global export class HtmlMetasData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.html.head.meta.HtmlMetasData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HtmlMetasData.jclinitDone) return;
        const jsaved = JThrowable.take(); HtmlMetasData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HtmlMetasData.jclinitDone = true;
        HtmlMetasData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: HtmlMetasData | null = null;
    static get instance(): HtmlMetasData | null {
        HtmlMetasData.jclinit();
        return HtmlMetasData.jv_instance;
    }
    static set instance(value: HtmlMetasData | null) {
        HtmlMetasData.jclinit();
        HtmlMetasData.jv_instance = value;
    }
    static jclinit_instance(): void {
        HtmlMetasData.jv_instance = new HtmlMetasData().jinit_HtmlMetasData_0();
    }
    NAME: string | null = null;

    jfields_HtmlMetasData(): void {
    this.NAME = "HTMLMETAS_NAME";
    }
    

    jinit_HtmlMetasData_0(): HtmlMetasData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_HtmlMetasData();
        return this;
    }
    

    static getInstance(): HtmlMetasData | null {
        return HtmlMetasData.instance;
    }
}

