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
// package org.allbinary.util
// import java.util.Enumeration
// import jsinterop.annotations.JsType

@global export class HashtableUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.util.HashtableUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HashtableUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); HashtableUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HashtableUtil.jclinitDone = true;
        HashtableUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: HashtableUtil | null = null;
    static get instance(): HashtableUtil | null {
        HashtableUtil.jclinit();
        return HashtableUtil.jv_instance;
    }
    static set instance(value: HashtableUtil | null) {
        HashtableUtil.jclinit();
        HashtableUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        HashtableUtil.jv_instance = new HashtableUtil().jinit_HashtableUtil_0();
    }
    enumerationUtil: EnumerationUtil | null = null;

    jfields_HashtableUtil(): void {
    this.enumerationUtil = EnumerationUtil.getInstance();
    }

    jinit_HashtableUtil_0(): HashtableUtil {
        super.jinit_JObject_0();
        this.jfields_HashtableUtil();
        return this;
    }
    

    static getInstance(): HashtableUtil | null {
        return HashtableUtil.instance;
    }
    

    putAll(fromHashtable: ABHashtable | null, hashtable: ABHashtable | null): void {
        if (JThrowable.pending !== null) return;
        let enumeration: JEnumeration | null = changetype<JEnumeration | null>(fromHashtable!.keys()); if (JThrowable.pending !== null) return;
        let keyCanBeNull: Object | null = null;
        let valueCanBeNull: Object | null = null;
        while ((this.enumerationUtil!.hasMoreElements(enumeration)) && JThrowable.pending === null) {
            { const jt = this.enumerationUtil!.nextElement(enumeration); if (JThrowable.pending !== null) return; keyCanBeNull = jt; }; if (JThrowable.pending !== null) return;
            { const jt = hashtable!.get(keyCanBeNull); if (JThrowable.pending !== null) return; valueCanBeNull = changetype<Object | null>(jt); }; if (JThrowable.pending !== null) return;
            if (valueCanBeNull == null) {
            } else {
                hashtable!.put(keyCanBeNull, valueCanBeNull); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getKeysAsArray(hashtable: ABHashtable | null): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        let objectArray: StaticArray<Object | null> | null = new StaticArray<Object | null>(hashtable!.size()); if (JThrowable.pending !== null) return null;
        let index: i32 = 0;
        let enumeration: JEnumeration | null = changetype<JEnumeration | null>(hashtable!.keys()); if (JThrowable.pending !== null) return null;
        while ((this.enumerationUtil!.hasMoreElements(enumeration)) && JThrowable.pending === null) {
            JArrays.put(objectArray, index++, this.enumerationUtil!.nextElement(enumeration)); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return objectArray;
    }
    

    getKeysAsList(hashtable: ABHashtable | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(hashtable!.size()); if (JThrowable.pending !== null) return null;
        let enumeration: JEnumeration | null = changetype<JEnumeration | null>(hashtable!.keys()); if (JThrowable.pending !== null) return null;
        while ((this.enumerationUtil!.hasMoreElements(enumeration)) && JThrowable.pending === null) {
            list!.add(this.enumerationUtil!.nextElement(enumeration)); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return list;
    }
}

