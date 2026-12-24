/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.game.configuration.persistance
// import javax.microedition.rms.RecordComparator

@global export class NullRecordComparator extends JObject implements RecordComparator {

    jclassName(): string {
        return "org.allbinary.game.configuration.persistance.NullRecordComparator";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullRecordComparator.jclinitDone) return;
        const jsaved = JThrowable.take(); NullRecordComparator.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullRecordComparator.jclinitDone = true;
        NullRecordComparator.jclinit_NULL_RECORD_COMPARATOR(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_RECORD_COMPARATOR: NullRecordComparator | null = null;
    static get NULL_RECORD_COMPARATOR(): NullRecordComparator | null {
        NullRecordComparator.jclinit();
        return NullRecordComparator.jv_NULL_RECORD_COMPARATOR;
    }
    static set NULL_RECORD_COMPARATOR(value: NullRecordComparator | null) {
        NullRecordComparator.jclinit();
        NullRecordComparator.jv_NULL_RECORD_COMPARATOR = value;
    }
    static jclinit_NULL_RECORD_COMPARATOR(): void {
        NullRecordComparator.jv_NULL_RECORD_COMPARATOR = new NullRecordComparator().jinit_NullRecordComparator_0();
    }

    jinit_NullRecordComparator_0(): NullRecordComparator {
        super.jinit_JObject_0();
        return this;
    }
    

    compare(rec1: StaticArray<i8> | null, rec2: StaticArray<i8> | null): i32 {
        return 0;
    }
}

