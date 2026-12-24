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
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.animation.Animation
// import org.allbinary.animation.AnimationBehavior
// import org.allbinary.animation.text.TextAnimation
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor
// import org.allbinary.logic.math.BasicDecimal

@global export class GeographicMapCellHistory extends JObject implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellHistory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicMapCellHistory.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicMapCellHistory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicMapCellHistory.jclinitDone = true;
        GeographicMapCellHistory.jclinit_NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY: StaticArray<GeographicMapCellHistory | null> | null = null;
    static get NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY(): StaticArray<GeographicMapCellHistory | null> | null {
        GeographicMapCellHistory.jclinit();
        return GeographicMapCellHistory.jv_NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY;
    }
    static set NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY(value: StaticArray<GeographicMapCellHistory | null> | null) {
        GeographicMapCellHistory.jclinit();
        GeographicMapCellHistory.jv_NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY = value;
    }
    static jclinit_NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY(): void {
        GeographicMapCellHistory.jv_NULL_GEOGRPAHIC_MAP_HISTORY_ARRAY = new StaticArray<GeographicMapCellHistory | null>(0);
    }
    logUtil: LogUtil | null = null;
    booleanFactory: BooleanFactory | null = null;
    list: BasicArrayList | null = null;
    visitedList: BasicArrayList | null = null;
    MISSED_INFO: string | null = null;
    animation: Animation | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    totalVisited: i32 = 0;
    halfWidth: i32 = 0;
    fontHeight: i32 = 0;
    RED: i32 = 0;

    jfields_GeographicMapCellHistory(): void {
    this.logUtil = LogUtil.getInstance();
    this.booleanFactory = BooleanFactory.getInstance();
    
    
    this.MISSED_INFO = "Missed";
    this.animation = new TextAnimation().jinit_TextAnimation_2(this.MISSED_INFO, AnimationBehavior.getInstance());
    this.myFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.totalVisited = 0;
    this.halfWidth = 0;
    this.fontHeight = 0;
    this.RED = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).RED!.intValue();
    }
    

    jinit_GeographicMapCellHistory_0(): GeographicMapCellHistory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GeographicMapCellHistory();
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.list = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.visitedList = jt; }; if (JThrowable.pending !== null) return this;
        this.init(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getHeight(); if (JThrowable.pending !== null) return; this.fontHeight = jt; }; if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    getTotalVisited(): i32 {
        return this.totalVisited;
    }
    

    getTotalNotVisited(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getSize() - this.totalVisited;
    }
    

    getSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.list!.size();
    }
    

    trackAll(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        this.list!.ensureCapacity(size); if (JThrowable.pending !== null) return;
        this.visitedList!.ensureCapacity(size); if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<GeographicMapCellPosition | null>(list!.get(index)); if (JThrowable.pending !== null) return; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return;
            this.track(geographicMapCellPosition); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    track(geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.list!.contains(geographicMapCellPosition)) { if (JThrowable.pending !== null) return;
            this.list!.add(geographicMapCellPosition); if (JThrowable.pending !== null) return;
            this.visitedList!.add(this.booleanFactory!.FALSE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getTracked(): BasicArrayList | null {
        return this.list;
    }
    

    getVisited(): BasicArrayList | null {
        return this.visitedList;
    }
    

    getAfterIfNotLast(geographicMapCellPosition: GeographicMapCellPosition | null): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let localList: BasicArrayList | null = this.list;
        let index: i32 = localList!.indexOf(geographicMapCellPosition); if (JThrowable.pending !== null) return null;
        if (localList!.size() > index + 1) { if (JThrowable.pending !== null) return null;
            return changetype<GeographicMapCellPosition | null>(localList!.get(index + 1));
        } if (JThrowable.pending !== null) return null;
        return geographicMapCellPosition;
    }
    

    getFirstUnvisited(): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let localList: BasicArrayList | null = this.list;
        let localVisitedList: BasicArrayList | null = this.visitedList;
        let size: i32 = localVisitedList!.size(); if (JThrowable.pending !== null) return null;
        let value: JBoolean | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<JBoolean | null>(this.visitedList!.get(index)); if (JThrowable.pending !== null) return null; value = jt; }; if (JThrowable.pending !== null) return null;
            if (value == this.booleanFactory!.FALSE) {
                return changetype<GeographicMapCellPosition | null>(localList!.get(index));
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GeographicMapCellPosition | null>(localList!.get(0));
    }
    

    getFirstUnvisitedIndex(): i32 {
        if (JThrowable.pending !== null) return 0;
        let localVisitedList: BasicArrayList | null = this.visitedList;
        let size: i32 = localVisitedList!.size(); if (JThrowable.pending !== null) return 0;
        let value: JBoolean | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<JBoolean | null>(this.visitedList!.get(index)); if (JThrowable.pending !== null) return 0; value = jt; }; if (JThrowable.pending !== null) return 0;
            if (value == this.booleanFactory!.FALSE) {
                return index;
            }
        } if (JThrowable.pending !== null) return 0;
        return 0;
    }
    

    getInPathButNotTracked(pathList: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let inPathButNotTrackedList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let localList: BasicArrayList | null = this.list;
        let size: i32 = pathList!.size(); if (JThrowable.pending !== null) return null;
        let geographicMapCellPosition: GeographicMapCellPosition | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<GeographicMapCellPosition | null>(pathList!.get(index)); if (JThrowable.pending !== null) return null; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return null;
            if (!localList!.contains(geographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
                inPathButNotTrackedList!.add(geographicMapCellPosition); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return inPathButNotTrackedList;
    }
    

    isVisited(geographicMapCellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        let index: i32 = this.list!.indexOf(geographicMapCellPosition); if (JThrowable.pending !== null) return false;
        if (index != -1) {
            let value: JBoolean | null = changetype<JBoolean | null>(this.visitedList!.get(index)); if (JThrowable.pending !== null) return false;
            if (value == this.booleanFactory!.TRUE) {
                return true;
            }
        } else {
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    visit(geographicMapCellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        let index: i32 = this.list!.indexOf(geographicMapCellPosition); if (JThrowable.pending !== null) return false;
        let value: JBoolean | null = null;
        if (index != -1) {
            { const jt = changetype<JBoolean | null>(this.visitedList!.get(index)); if (JThrowable.pending !== null) return false; value = jt; }; if (JThrowable.pending !== null) return false;
            let TRUE: JBoolean | null = this.booleanFactory!.TRUE;
            if (value != TRUE) {
                this.visitedList!.set(index, TRUE); if (JThrowable.pending !== null) return false;
                this.totalVisited++;
                return true;
            } if (JThrowable.pending !== null) return false;
        } else {
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isAllVisited(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.totalVisited == this.getSize() - 1) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isAllVisited2(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.totalVisited == this.getSize()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isPortionVisited(basicDecimal: BasicDecimal | null): bool {
        if (JThrowable.pending !== null) return false;
        let size: i32 = this.getSize(); if (JThrowable.pending !== null) return false;
        let numberRequired: i32 = jidiv(<i32>((size << basicDecimal!.getScaledFactor())), <i32>((<i32>(basicDecimal!.getUnscaled())))); if (JThrowable.pending !== null) return false;
        let numberNotVisited: i32 = this.getSize() - 1 - this.totalVisited; if (JThrowable.pending !== null) return false;
        if (size - numberNotVisited > numberRequired) {
            return true;
        } else {
            return false;
        }
        return false;
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        let localVisitedList: BasicArrayList | null = this.visitedList;
        let localFalseBoolean: JBoolean | null = this.booleanFactory!.FALSE;
        let size: i32 = localVisitedList!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = size - 1; index >= 0; index--) {
            localVisitedList!.set(index, localFalseBoolean); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.totalVisited = 0;
    }
    

    paintNotVisitedRelativeToPoint(graphics: Graphics | null, tiledLayer: AllBinaryTiledLayer | null, point: GPoint | null): void {
        if (JThrowable.pending !== null) return;
        let x: i32 = point!.getX() - tiledLayer!.getXP(); if (JThrowable.pending !== null) return;
        let y: i32 = point!.getY() - tiledLayer!.getYP(); if (JThrowable.pending !== null) return;
        if (this.halfWidth == 0) {
            { const jt = (jnp<Font | null>(graphics!.getFont()).stringWidth(this.MISSED_INFO) >> 1); if (JThrowable.pending !== null) return; this.halfWidth = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let height: i32 = 2 * this.fontHeight;
        this.animation!.paintXY(graphics, x + this.halfWidth, y + (height)); if (JThrowable.pending !== null) return;
    }
    

    paintNotVisited(graphics: Graphics | null, geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.myFontProcessor).process(graphics); if (JThrowable.pending !== null) break;
            jnn(graphics).setColor(this.RED); if (JThrowable.pending !== null) break;
            let localVisitedList: BasicArrayList | null = this.visitedList;
            let size: i32 = jnn(localVisitedList).size(); if (JThrowable.pending !== null) break;
            let geographicMapCellPosition: GeographicMapCellPosition | null = null;
            let isCellVisitedBoolean: JBoolean | null = null;
            for (let index: i32 = size; --index >= 0; ) {
                { const jt = changetype<GeographicMapCellPosition | null>(jnn(this.list).get(index)); if (JThrowable.pending !== null) break; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) break;
                { const jt = changetype<JBoolean | null>(jnn(localVisitedList).get(index)); if (JThrowable.pending !== null) break; isCellVisitedBoolean = jt; }; if (JThrowable.pending !== null) break;
                if (!jnn(isCellVisitedBoolean).booleanValue()) { if (JThrowable.pending !== null) break;
                    this.paintNotVisitedRelativeToPoint(graphics, jnn(geographicMapInterface).getAllBinaryTiledLayer(), jnn(geographicMapCellPosition).getPoint()); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, "paintNotVisited", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        this.list!.clear(); if (JThrowable.pending !== null) return;
        this.visitedList!.clear(); if (JThrowable.pending !== null) return;
        this.totalVisited = 0;
    }
}

