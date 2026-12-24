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

@global export class HtmlMetaAttributeDataFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.html.head.meta.HtmlMetaAttributeDataFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HtmlMetaAttributeDataFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); HtmlMetaAttributeDataFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HtmlMetaAttributeDataFactory.jclinitDone = true;
        HtmlMetaAttributeDataFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: HtmlMetaAttributeDataFactory | null = null;
    static get instance(): HtmlMetaAttributeDataFactory | null {
        HtmlMetaAttributeDataFactory.jclinit();
        return HtmlMetaAttributeDataFactory.jv_instance;
    }
    static set instance(value: HtmlMetaAttributeDataFactory | null) {
        HtmlMetaAttributeDataFactory.jclinit();
        HtmlMetaAttributeDataFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        HtmlMetaAttributeDataFactory.jv_instance = new HtmlMetaAttributeDataFactory().jinit_HtmlMetaAttributeDataFactory_0();
    }
    NAME: HtmlMetaAttributeData | null = null;
    HTTP_EQUIV: HtmlMetaAttributeData | null = null;
    CONTENT: HtmlMetaAttributeData | null = null;

    jfields_HtmlMetaAttributeDataFactory(): void {
    this.NAME = new HtmlMetaAttributeData().jinit_HtmlMetaAttributeData_2(0, "HTMLMETA_ATTRIBUTE_NAME");
    this.HTTP_EQUIV = new HtmlMetaAttributeData().jinit_HtmlMetaAttributeData_2(1, "HTMLMETA_ATTRIBUTE_HTTPEQUIV");
    this.CONTENT = new HtmlMetaAttributeData().jinit_HtmlMetaAttributeData_2(2, "HTMLMETA_ATTRIBUTE_CONTENT");
    }
    

    static getInstance(): HtmlMetaAttributeDataFactory | null {
        return HtmlMetaAttributeDataFactory.instance;
    }
    

    jinit_HtmlMetaAttributeDataFactory_0(): HtmlMetaAttributeDataFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_HtmlMetaAttributeDataFactory();
        return this;
    }
}

