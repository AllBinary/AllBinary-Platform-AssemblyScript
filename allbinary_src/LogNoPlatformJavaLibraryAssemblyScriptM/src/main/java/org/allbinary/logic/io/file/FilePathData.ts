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
// package org.allbinary.logic.io.file
// import java.io.File

@global export class FilePathData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.file.FilePathData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FilePathData.jclinitDone) return;
        const jsaved = JThrowable.take(); FilePathData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FilePathData.jclinitDone = true;
        FilePathData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FilePathData | null = null;
    static get instance(): FilePathData | null {
        FilePathData.jclinit();
        return FilePathData.jv_instance;
    }
    static set instance(value: FilePathData | null) {
        FilePathData.jclinit();
        FilePathData.jv_instance = value;
    }
    static jclinit_instance(): void {
        FilePathData.jv_instance = new FilePathData().jinit_FilePathData_0();
    }
    SEPARATORCHAR: u16 = 0;
    PATH_START: string | null = null;

    jfields_FilePathData(): void {
    this.SEPARATORCHAR = JFile.separatorChar;
    this.PATH_START = JFile.separator;
    }
    

    static getInstance(): FilePathData | null {
        return FilePathData.instance;
    }
    

    jinit_FilePathData_0(): FilePathData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_FilePathData();
        if (JFile.separatorChar == (<u16>0x5C)) {
            this.PATH_START = jstr(JFile.separator) + jstr(JFile.separator);
        }
        return this;
    }
}

