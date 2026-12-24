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
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.graphics.color.BasicColor

@global export class RaceTrackInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackInfo";
    }
    id: JInteger | null = null;
    name: string | null = null;
    raceTrackFrictionProperties: RaceTrackFrictionProperties | null = null;
    foregroundBasicColor: BasicColor | null = null;
    backgroundBasicColor: BasicColor | null = null;
    qualifyTime: i32 = 0;
    worstContinuePosition: i32 = 0;
    totalLaps: i32 = 0;

    jfields_RaceTrackInfo(): void {
    
    
    
    
    
    
    
    
    }
    

    jinit_RaceTrackInfo_8(id: JInteger | null, name: string | null, raceTrackFrictionProperties: RaceTrackFrictionProperties | null, foregroundBasicColor: BasicColor | null, backgroundBasicColor: BasicColor | null, qualifyTime: i32, worstContinuePosition: i32, totalLaps: i32): RaceTrackInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RaceTrackInfo();
        this.id = id;
        this.name = name;
        this.raceTrackFrictionProperties = raceTrackFrictionProperties;
        this.backgroundBasicColor = backgroundBasicColor;
        this.foregroundBasicColor = foregroundBasicColor;
        this.qualifyTime = qualifyTime;
        this.worstContinuePosition = worstContinuePosition;
        this.totalLaps = totalLaps;
        return this;
    }
    

    getId(): JInteger | null {
        return this.id;
    }
    

    setId(id: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        this.id = id;
    }
    

    getName(): string | null {
        return this.name;
    }
    

    setName(name: string | null): void {
        if (JThrowable.pending !== null) return;
        this.name = name;
    }
    

    getQualifyTime(): i32 {
        return this.qualifyTime;
    }
    

    setQualifyTime(qualifyTime: i32): void {
        if (JThrowable.pending !== null) return;
        this.qualifyTime = qualifyTime;
    }
    

    getWorstContinuePosition(): i32 {
        return this.worstContinuePosition;
    }
    

    setWorstContinuePosition(worstContinuePosition: i32): void {
        if (JThrowable.pending !== null) return;
        this.worstContinuePosition = worstContinuePosition;
    }
    

    getTotalLaps(): i32 {
        return this.totalLaps;
    }
    

    setTotalLaps(totalLaps: i32): void {
        if (JThrowable.pending !== null) return;
        this.totalLaps = totalLaps;
    }
    

    getForegroundBasicColor(): BasicColor | null {
        return this.foregroundBasicColor;
    }
    

    setForegroundBasicColor(foregroundBasicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.foregroundBasicColor = foregroundBasicColor;
    }
    

    getBackgroundBasicColor(): BasicColor | null {
        return this.backgroundBasicColor;
    }
    

    setBackgroundBasicColor(backgroundBasicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.backgroundBasicColor = backgroundBasicColor;
    }
    

    getRaceTrackFrictionProperties(): RaceTrackFrictionProperties | null {
        return this.raceTrackFrictionProperties;
    }
    

    setRaceTrackFrictionProperties(raceTrackFrictionProperties: RaceTrackFrictionProperties | null): void {
        if (JThrowable.pending !== null) return;
        this.raceTrackFrictionProperties = raceTrackFrictionProperties;
    }
}

