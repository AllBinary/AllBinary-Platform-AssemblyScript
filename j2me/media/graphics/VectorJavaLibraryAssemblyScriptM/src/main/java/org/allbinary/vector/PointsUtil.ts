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
// package org.allbinary.vector

@global export class PointsUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.vector.PointsUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PointsUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); PointsUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PointsUtil.jclinitDone = true;
        PointsUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PointsUtil | null = null;
    static get instance(): PointsUtil | null {
        PointsUtil.jclinit();
        return PointsUtil.jv_instance;
    }
    static set instance(value: PointsUtil | null) {
        PointsUtil.jclinit();
        PointsUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        PointsUtil.jv_instance = new PointsUtil().jinit_PointsUtil_0();
    }

    jinit_PointsUtil_0(): PointsUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): PointsUtil | null {
        return PointsUtil.instance;
    }
    

    adjustXY(points: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null, x: i32, y: i32): StaticArray<StaticArray<StaticArray<i32> | null> | null> | null {
        if (JThrowable.pending !== null) return null;
        let size: i32 = points!.length;
        let newPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null = JArrays.new3<i32>(size, 0, 0);
        for (let index: i32 = 0; index < size; index++) {
            let size2: i32 = JArrays.lenp(JArrays.get(points, index)); if (JThrowable.pending !== null) return null;
            JArrays.put(newPoints, index, JArrays.new2<i32>(size2, 2)); if (JThrowable.pending !== null) return null;
            for (let index2: i32 = 0; index2 < size2; index2++) {
                if (JArrays.get(JArrays.get(JArrays.get(points, index), index2), 0) != 1000) { if (JThrowable.pending !== null) return null;
                    JArrays.put(JArrays.get(JArrays.get(newPoints, index), index2), 0, JArrays.get(JArrays.get(JArrays.get(points, index), index2), 0) + x); if (JThrowable.pending !== null) return null;
                    JArrays.put(JArrays.get(JArrays.get(newPoints, index), index2), 1, JArrays.get(JArrays.get(JArrays.get(points, index), index2), 1) + y); if (JThrowable.pending !== null) return null;
                } else { if (JThrowable.pending !== null) return null;
                    JArrays.put(JArrays.get(JArrays.get(newPoints, index), index2), 0, 1000); if (JThrowable.pending !== null) return null;
                    JArrays.put(JArrays.get(JArrays.get(newPoints, index), index2), 1, 1000); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return newPoints;
    }
    

    adjust_2(points: StaticArray<StaticArray<i32> | null> | null, both: i32): StaticArray<StaticArray<i32> | null> | null {
        if (JThrowable.pending !== null) return null;
        return this.adjust_3(points, both, both);
    }
    

    adjust_3(points: StaticArray<StaticArray<i32> | null> | null, x: i32, y: i32): StaticArray<StaticArray<i32> | null> | null {
        if (JThrowable.pending !== null) return null;
        let newPoints: StaticArray<StaticArray<i32> | null> | null = JArrays.new2<i32>(points!.length, 2);
        for (let index2: i32 = 0; index2 < points!.length; index2++) {
            if (JArrays.get(JArrays.get(points, index2), 0) != 1000) { if (JThrowable.pending !== null) return null;
                JArrays.put(JArrays.get(newPoints, index2), 0, JArrays.get(JArrays.get(points, index2), 0) + x); if (JThrowable.pending !== null) return null;
                JArrays.put(JArrays.get(newPoints, index2), 1, JArrays.get(JArrays.get(points, index2), 1) + y); if (JThrowable.pending !== null) return null;
            } else { if (JThrowable.pending !== null) return null;
                JArrays.put(JArrays.get(newPoints, index2), 0, 1000); if (JThrowable.pending !== null) return null;
                JArrays.put(JArrays.get(newPoints, index2), 1, 1000); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return newPoints;
    }
}

