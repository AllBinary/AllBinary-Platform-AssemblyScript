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
// package org.allbinary.media.graphics.geography.map
// import org.allbinary.logic.NullUtil

@global export class GeographicMapCellHistoryProgress extends GeographicMapCellHistoryProgressBase {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellHistoryProgress";
    }
    totalVisitedArray: StaticArray<i32> | null = null;
    geographicMapCellHistoryArray: StaticArray<GeographicMapCellHistory | null> | null = null;

    jfields_GeographicMapCellHistoryProgress(): void {
    this.totalVisitedArray = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY;
    this.geographicMapCellHistoryArray = GeographicMapCellHistory.NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY;
    }
    

    jinit_GeographicMapCellHistoryProgress_1(geographicMapCellHistoryArray: StaticArray<GeographicMapCellHistory | null> | null): GeographicMapCellHistoryProgress {
        if (JThrowable.pending !== null) return this;
        super.jinit_GeographicMapCellHistoryProgressBase_0();
        this.jfields_GeographicMapCellHistoryProgress();
        this.geographicMapCellHistoryArray = geographicMapCellHistoryArray;
        this.init(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        this.totalVisitedArray = new StaticArray<i32>(this.geographicMapCellHistoryArray!.length);
    }
    

    isAnyProgress(): bool {
        if (JThrowable.pending !== null) return false;
        let isProgressing: bool = false;
        let size: i32 = this.geographicMapCellHistoryArray!.length;
        let currentTotalVisited: i32 = 0;
        let totalVisited: i32 = 0;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = jnp(JArrays.get(this.geographicMapCellHistoryArray, index)).getTotalVisited(); if (JThrowable.pending !== null) return false; totalVisited = jt; }; if (JThrowable.pending !== null) return false;
            currentTotalVisited = JArrays.get(this.totalVisitedArray, index); if (JThrowable.pending !== null) return false;
            if (currentTotalVisited < totalVisited) {
                isProgressing = true;
                JArrays.put(this.totalVisitedArray, index, totalVisited); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return isProgressing;
    }
}

