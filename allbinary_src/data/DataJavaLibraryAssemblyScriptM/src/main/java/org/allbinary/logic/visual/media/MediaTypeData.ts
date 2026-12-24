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
// package org.allbinary.logic.visual.media

@global export class MediaTypeData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.media.MediaTypeData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MediaTypeData.jclinitDone) return;
        const jsaved = JThrowable.take(); MediaTypeData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MediaTypeData.jclinitDone = true;
        MediaTypeData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: MediaTypeData | null = null;
    static get instance(): MediaTypeData | null {
        MediaTypeData.jclinit();
        return MediaTypeData.jv_instance;
    }
    static set instance(value: MediaTypeData | null) {
        MediaTypeData.jclinit();
        MediaTypeData.jv_instance = value;
    }
    static jclinit_instance(): void {
        MediaTypeData.jv_instance = new MediaTypeData().jinit_MediaTypeData_0();
    }
    RESIZABLE_MEDIA: string | null = null;
    NOT_RESIZABLE_MEDIA: string | null = null;

    jfields_MediaTypeData(): void {
    this.RESIZABLE_MEDIA = "RESIZABLE_MEDIA";
    this.NOT_RESIZABLE_MEDIA = "NOT_RESIZABLE_MEDIA";
    }
    

    static getInstance(): MediaTypeData | null {
        return MediaTypeData.instance;
    }
    

    jinit_MediaTypeData_0(): MediaTypeData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_MediaTypeData();
        return this;
    }
}

