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
// package org.allbinary.logic.io
// import org.allbinary.logic.io.file.AbFile

@global export class DataOutputStreamFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.DataOutputStreamFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DataOutputStreamFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); DataOutputStreamFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DataOutputStreamFactory.jclinitDone = true;
        DataOutputStreamFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DataOutputStreamFactory | null = null;
    static get instance(): DataOutputStreamFactory | null {
        DataOutputStreamFactory.jclinit();
        return DataOutputStreamFactory.jv_instance;
    }
    static set instance(value: DataOutputStreamFactory | null) {
        DataOutputStreamFactory.jclinit();
        DataOutputStreamFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        DataOutputStreamFactory.jv_instance = new DataOutputStreamFactory().jinit_DataOutputStreamFactory_0();
    }

    jinit_DataOutputStreamFactory_0(): DataOutputStreamFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): DataOutputStreamFactory | null {
        return DataOutputStreamFactory.instance;
    }
    

    getInstanceForAbFile(file: AbFile | null): AbDataOutputStream | null {
        if (JThrowable.pending !== null) return null;
        let idFileOutputStream: AbFileOutputStream | null = AbFileOutputStream.createFromAbFile(file); if (JThrowable.pending !== null) return null;
        let idOutData: AbDataOutputStream | null = new AbDataOutputStream().jinit_AbDataOutputStream_1(idFileOutputStream); if (JThrowable.pending !== null) return null;
        return idOutData;
    }
    

    getInstance2(filePath: string | null, fileName: string | null): AbDataOutputStream | null {
        if (JThrowable.pending !== null) return null;
        let fileStreamFactory: FileStreamFactory | null = FileStreamFactory.getInstance(); if (JThrowable.pending !== null) return null;
        let fileOutputStream: AbFileOutputStream | null = fileStreamFactory!.getFileOutputStreamInstance(filePath, fileName); if (JThrowable.pending !== null) return null;
        let idOutData: AbDataOutputStream | null = new AbDataOutputStream().jinit_AbDataOutputStream_1(fileOutputStream); if (JThrowable.pending !== null) return null;
        return idOutData;
    }
}

