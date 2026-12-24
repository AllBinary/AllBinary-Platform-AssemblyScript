/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2026 AllBinary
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
// package org.allbinary
// import java.io.IOException
// import java.io.InputStream
// import javax.microedition.lcdui.Form
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.LcduiItem
// import javax.microedition.media.Manager
// import javax.microedition.media.MediaException
// import javax.microedition.media.Player

//like microemu-playn, so the languages without overloading can be generated. J2ME uses the MIDP overloads.
@global export class MIDPUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.MIDPUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MIDPUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); MIDPUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MIDPUtil.jclinitDone = true;
        MIDPUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: MIDPUtil | null = null;
    static get instance(): MIDPUtil | null {
        MIDPUtil.jclinit();
        return MIDPUtil.jv_instance;
    }
    static set instance(value: MIDPUtil | null) {
        MIDPUtil.jclinit();
        MIDPUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        MIDPUtil.jv_instance = new MIDPUtil().jinit_MIDPUtil_0();
    }

    jinit_MIDPUtil_0(): MIDPUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): MIDPUtil | null {
        return MIDPUtil.instance;
    }
    

    createImageWH(width: i32, height: i32): Image | null {
        if (JThrowable.pending !== null) return null;
        return Image.createImageWH(width, height);
    }
    

    createImageFromByteArray(imageData: StaticArray<i8> | null, imageOffset: i32, imageLength: i32): Image | null {
        if (JThrowable.pending !== null) return null;
        return Image.createImageFromByteArray(imageData, imageOffset, imageLength);
    }
    

    createImageFromInputStream(inputStream: JInputStream | null): Image | null {
        if (JThrowable.pending !== null) return null;
        return Image.createImageFromInputStream(inputStream);
    }
    

    createPlayerFromInputStream(inputStream: JInputStream | null, type: string | null): Player | null {
        if (JThrowable.pending !== null) return null;
        return Manager.createPlayerFromInputStream(inputStream, type);
    }
    

    appendItem(form: Form | null, item: LcduiItem | null): i32 {
        if (JThrowable.pending !== null) return 0;
        return form!.appendItem(item);
    }
}

