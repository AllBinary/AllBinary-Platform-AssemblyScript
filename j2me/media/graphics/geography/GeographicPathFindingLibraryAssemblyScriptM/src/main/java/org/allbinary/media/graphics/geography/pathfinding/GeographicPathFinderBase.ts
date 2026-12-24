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
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList

@global export class GeographicPathFinderBase extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.GeographicPathFinderBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicPathFinderBase.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicPathFinderBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicPathFinderBase.jclinitDone = true;
        GeographicPathFinderBase.jclinit_NULL_GEOGRAPHIC_PATH_FINDER_BASE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GEOGRAPHIC_PATH_FINDER_BASE: GeographicPathFinderBase | null = null;
    static get NULL_GEOGRAPHIC_PATH_FINDER_BASE(): GeographicPathFinderBase | null {
        GeographicPathFinderBase.jclinit();
        return GeographicPathFinderBase.jv_NULL_GEOGRAPHIC_PATH_FINDER_BASE;
    }
    static set NULL_GEOGRAPHIC_PATH_FINDER_BASE(value: GeographicPathFinderBase | null) {
        GeographicPathFinderBase.jclinit();
        GeographicPathFinderBase.jv_NULL_GEOGRAPHIC_PATH_FINDER_BASE = value;
    }
    static jclinit_NULL_GEOGRAPHIC_PATH_FINDER_BASE(): void {
        GeographicPathFinderBase.jv_NULL_GEOGRAPHIC_PATH_FINDER_BASE = new GeographicPathFinderBase().jinit_GeographicPathFinderBase_0();
    }
    commonStrings: CommonStrings | null = null;

    jfields_GeographicPathFinderBase(): void {
    this.commonStrings = CommonStrings.getInstance();
    }

    jinit_GeographicPathFinderBase_0(): GeographicPathFinderBase {
        super.jinit_JObject_0();
        this.jfields_GeographicPathFinderBase();
        return this;
    }
    

    searchTotalPath(startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null, totalPaths: i32): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    searchTotalPathN(startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null, totalPaths: i32, multipassState: MultipassState | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

