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
// import java.util.HashMap
// import org.allbinary.logic.StdUtil

@global export class MediaData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.media.MediaData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MediaData.jclinitDone) return;
        const jsaved = JThrowable.take(); MediaData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MediaData.jclinitDone = true;
        MediaData.jclinit_hashMap(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_hashMap: JHashMap | null = null;
    static get hashMap(): JHashMap | null {
        MediaData.jclinit();
        return MediaData.jv_hashMap;
    }
    static set hashMap(value: JHashMap | null) {
        MediaData.jclinit();
        MediaData.jv_hashMap = value;
    }
    static jclinit_hashMap(): void {
        MediaData.jv_hashMap = jnp<StdUtil | null>(StdUtil.getInstance()).createHashMap();
    }
    name: string | null = null;
    type: string | null = null;
    extension: string | null = null;

    jfields_MediaData(): void {
    
    
    
    }
    

    jinit_MediaData_1(a_Name: string | null): MediaData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_MediaData();
        this.name = a_Name;
        this.extension = jstr(".") + jstr(this.name);
        { const jt = jnp<MediaTypeData | null>(MediaTypeData.getInstance()).NOT_RESIZABLE_MEDIA; if (JThrowable.pending !== null) return this; this.type = jt; }; if (JThrowable.pending !== null) return this;
        MediaData.hashMap!.put(a_Name, this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getName(): string | null {
        return this.name;
    }
    

    getType(): string | null {
        return this.type;
    }
    

    getExtension(): string | null {
        return this.extension;
    }
    

    isConvertableTo(mediaData: MediaData | null): bool {
        if (JThrowable.pending !== null) return false;
        if (this == jnp<MediaDataFactory | null>(MediaDataFactory.getInstance()).GIF && mediaData == jnp<MediaDataFactory | null>(MediaDataFactory.getInstance()).JPG) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return this.getName();
    }
    

    static get(a_Name: string | null): MediaData | null {
        if (JThrowable.pending !== null) return null;
        let mediaData: MediaData | null = changetype<MediaData | null>(MediaData.hashMap!.get(a_Name)); if (JThrowable.pending !== null) return null;
        if (mediaData != null) {
            return mediaData;
        } else {
            { JThrowable.raise(new JException().jinit_JException_1("No Such MediaData")); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    static getDefault(): MediaData | null {
        if (JThrowable.pending !== null) return null;
        return jnp<MediaDataFactory | null>(MediaDataFactory.getInstance()).JPG;
    }
    

    static toHashMap(): JHashMap | null {
        return MediaData.hashMap;
    }
}

