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
// package org.allbinary.logic.java.byteutil

@global export class ByteUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.java.byteutil.ByteUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ByteUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ByteUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ByteUtil.jclinitDone = true;
        ByteUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ByteUtil | null = null;
    static get instance(): ByteUtil | null {
        ByteUtil.jclinit();
        return ByteUtil.jv_instance;
    }
    static set instance(value: ByteUtil | null) {
        ByteUtil.jclinit();
        ByteUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ByteUtil.jv_instance = new ByteUtil().jinit_ByteUtil_0();
    }
    

    static getInstance(): ByteUtil | null {
        return ByteUtil.instance;
    }
    

    jinit_ByteUtil_0(): ByteUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    xor(array: StaticArray<i8> | null, mask: i8): StaticArray<i8> | null {
        if (JThrowable.pending !== null) return null;
        let bytes: StaticArray<i8> | null = new StaticArray<i8>(array!.length);
        let size: i32 = array!.length;
        let index: i32 = 0;
        let currentByte: i8 = 0;
        while (index < size) {
            currentByte = JArrays.get(array, index); if (JThrowable.pending !== null) return null;
            JArrays.put(bytes, index, (<i8>(((<i32>(currentByte)) ^ mask)))); if (JThrowable.pending !== null) return null;
            index++;
        } if (JThrowable.pending !== null) return null;
        return bytes;
    }
    

    not(array: StaticArray<i8> | null): StaticArray<i8> | null {
        if (JThrowable.pending !== null) return null;
        let bytes: StaticArray<i8> | null = new StaticArray<i8>(array!.length);
        let size: i32 = array!.length;
        let index: i32 = 0;
        while (index < size) {
            JArrays.put(bytes, index, (<i8>(~JArrays.get(array, index)))); if (JThrowable.pending !== null) return null;
            index++;
        } if (JThrowable.pending !== null) return null;
        return bytes;
    }
    

    xorByte(array: StaticArray<i8> | null, index: i32): StaticArray<i8> | null {
        if (JThrowable.pending !== null) return null;
        let mask: i8 = 0;
        if (index == 0) {
            mask = 1;
        }
        if (index == 1) {
            mask = 2;
        }
        if (index == 2) {
            mask = 4;
        }
        if (index == 3) {
            mask = 8;
        }
        if (index == 4) {
            mask = 16;
        }
        if (index == 5) {
            mask = 32;
        }
        if (index == 6) {
            mask = 64;
        }
        if (index == 7) {
            mask = (<i8>(-127));
        }
        return this.xor(array, mask);
    }
    

    compare(newByteArray: StaticArray<i8> | null, oldByteArray: StaticArray<i8> | null): bool {
        if (JThrowable.pending !== null) return false;
        if (newByteArray!.length != oldByteArray!.length) {
            return false;
        } else {
        }
        let size: i32 = newByteArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            if (JArrays.get(newByteArray, index) != JArrays.get(oldByteArray, index)) { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    compareWithStats(newByteArray: StaticArray<i8> | null, newSize: i32, oldByteArray: StaticArray<i8> | null, stats: StaticArray<i32> | null): bool {
        if (JThrowable.pending !== null) return false;
        if (newSize != oldByteArray!.length) {
            JArrays.put(stats, 0, -1); if (JThrowable.pending !== null) return false;
            JArrays.put(stats, 2, newSize); if (JThrowable.pending !== null) return false;
            JArrays.put(stats, 3, oldByteArray!.length); if (JThrowable.pending !== null) return false;
            return false;
        } else {
            JArrays.put(stats, 0, newSize); if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        JArrays.put(stats, 1, 0); if (JThrowable.pending !== null) return false;
        let size: i32 = newSize;
        for (let index: i32 = 0; index < size; index++) {
            if (JArrays.get(newByteArray, index) != JArrays.get(oldByteArray, index)) { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
            JArrays.at(stats, 1)[JArrays.ci]++; if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
}

