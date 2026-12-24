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
// package org.allbinary.game.ag.vector

@global export class MineVectorData extends JObject {

    jclassName(): string {
        return "org.allbinary.game.ag.vector.MineVectorData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MineVectorData.jclinitDone) return;
        const jsaved = JThrowable.take(); MineVectorData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MineVectorData.jclinitDone = true;
        MineVectorData.jclinit_points(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_points: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null = null;
    static get points(): StaticArray<StaticArray<StaticArray<i32> | null> | null> | null {
        MineVectorData.jclinit();
        return MineVectorData.jv_points;
    }
    static set points(value: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null) {
        MineVectorData.jclinit();
        MineVectorData.jv_points = value;
    }
    static jclinit_points(): void {
        MineVectorData.jv_points = StaticArray.fromArray<StaticArray<StaticArray<i32> | null> | null>([StaticArray.fromArray<StaticArray<i32> | null>([StaticArray.fromArray<i32>([10, 5]), StaticArray.fromArray<i32>([2, 6]), StaticArray.fromArray<i32>([1000, 1000]), StaticArray.fromArray<i32>([2, 2]), StaticArray.fromArray<i32>([10, 9]), StaticArray.fromArray<i32>([1000, 1000]), StaticArray.fromArray<i32>([10, 2]), StaticArray.fromArray<i32>([2, 9]), StaticArray.fromArray<i32>([1000, 1000]), StaticArray.fromArray<i32>([2, 5]), StaticArray.fromArray<i32>([10, 6]), StaticArray.fromArray<i32>([1000, 1000]), StaticArray.fromArray<i32>([7, 9]), StaticArray.fromArray<i32>([5, 2]), StaticArray.fromArray<i32>([1000, 1000]), StaticArray.fromArray<i32>([7, 2]), StaticArray.fromArray<i32>([5, 9]), StaticArray.fromArray<i32>([1000, 1000])])]);
    }
    

    jinit_MineVectorData_0(): MineVectorData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

