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
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory

@global export class GeographicMapCellPathHistoryInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.GeographicMapCellPathHistoryInfo";
    }
    previousGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    previousOnPathGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    nextUnvisitedOnPathGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    nextOnPathGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    nextChosenOnPathGeographicMapCellPosition: GeographicMapCellPosition | null = null;

    jfields_GeographicMapCellPathHistoryInfo(): void {
    this.previousGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.previousOnPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.nextUnvisitedOnPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.nextOnPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.nextChosenOnPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    }

    jinit_GeographicMapCellPathHistoryInfo_0(): GeographicMapCellPathHistoryInfo {
        super.jinit_JObject_0();
        this.jfields_GeographicMapCellPathHistoryInfo();
        return this;
    }
    

    getPreviousGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.previousGeographicMapCellPosition;
    }
    

    setPreviousGeographicMapCellPosition(previousGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.previousGeographicMapCellPosition = previousGeographicMapCellPosition;
    }
    

    getPreviousOnPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.previousOnPathGeographicMapCellPosition;
    }
    

    setPreviousOnPathGeographicMapCellPosition(previousOnPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.previousOnPathGeographicMapCellPosition = previousOnPathGeographicMapCellPosition;
    }
    

    getNextUnvisitedOnPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.nextUnvisitedOnPathGeographicMapCellPosition;
    }
    

    setNextUnvisitedOnPathGeographicMapCellPosition(nextUnvisitedOnPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.nextUnvisitedOnPathGeographicMapCellPosition = nextUnvisitedOnPathGeographicMapCellPosition;
    }
    

    getNextOnPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.nextOnPathGeographicMapCellPosition;
    }
    

    setNextOnPathGeographicMapCellPosition(nextOnPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.nextOnPathGeographicMapCellPosition = nextOnPathGeographicMapCellPosition;
    }
    

    getNextChosenOnPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.nextChosenOnPathGeographicMapCellPosition;
    }
    

    setNextChosenOnPathGeographicMapCellPosition(nextChosenOnPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.nextChosenOnPathGeographicMapCellPosition = nextChosenOnPathGeographicMapCellPosition;
    }
}

