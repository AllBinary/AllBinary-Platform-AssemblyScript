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
// package org.allbinary.logic.java

@global export class FileExtensionData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.java.FileExtensionData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FileExtensionData.jclinitDone) return;
        const jsaved = JThrowable.take(); FileExtensionData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FileExtensionData.jclinitDone = true;
        FileExtensionData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FileExtensionData | null = null;
    static get instance(): FileExtensionData | null {
        FileExtensionData.jclinit();
        return FileExtensionData.jv_instance;
    }
    static set instance(value: FileExtensionData | null) {
        FileExtensionData.jclinit();
        FileExtensionData.jv_instance = value;
    }
    static jclinit_instance(): void {
        FileExtensionData.jv_instance = new FileExtensionData().jinit_FileExtensionData_0();
    }
    DOT_JAVA_SOURCE: string | null = null;
    JAVA_SOURCE: string | null = null;

    jfields_FileExtensionData(): void {
    this.DOT_JAVA_SOURCE = ".java";
    this.JAVA_SOURCE = "java";
    }
    

    static getInstance(): FileExtensionData | null {
        return FileExtensionData.instance;
    }
    

    jinit_FileExtensionData_0(): FileExtensionData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_FileExtensionData();
        return this;
    }
}

