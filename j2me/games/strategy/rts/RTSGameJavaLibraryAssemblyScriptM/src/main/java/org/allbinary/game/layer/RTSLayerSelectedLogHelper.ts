/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.game.layer
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonLabels
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.math.AngleInfo
// import org.allbinary.math.NamedAngle
// import org.allbinary.math.PositionStrings
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export class RTSLayerSelectedLogHelper extends RTSLayerLogHelper {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayerSelectedLogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RTSLayerSelectedLogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); RTSLayerSelectedLogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RTSLayerSelectedLogHelper.jclinitDone = true;
        RTSLayerSelectedLogHelper.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: RTSLayerSelectedLogHelper | null = null;
    static get instanceC(): RTSLayerSelectedLogHelper | null {
        RTSLayerSelectedLogHelper.jclinit();
        return RTSLayerSelectedLogHelper.jv_instanceC;
    }
    static set instanceC(value: RTSLayerSelectedLogHelper | null) {
        RTSLayerSelectedLogHelper.jclinit();
        RTSLayerSelectedLogHelper.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        RTSLayerSelectedLogHelper.jv_instanceC = new RTSLayerSelectedLogHelper().jinit_RTSLayerSelectedLogHelper_0();
    }
    logUtil: LogUtil | null = null;
    commonSeps: CommonSeps | null = null;
    positionStrings: PositionStrings | null = null;
    TRACKTO_TURNTO: string | null = null;

    jfields_RTSLayerSelectedLogHelper(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonSeps = CommonSeps.getInstance();
    this.positionStrings = PositionStrings.getInstance();
    this.TRACKTO_TURNTO = "trackTo:turnTo";
    }

    jinit_RTSLayerSelectedLogHelper_0(): RTSLayerSelectedLogHelper {
        super.jinit_RTSLayerLogHelper_0();
        this.jfields_RTSLayerSelectedLogHelper();
        return this;
    }
    

    static getInstance(): RTSLayerSelectedLogHelper | null {
        return RTSLayerSelectedLogHelper.instanceC;
    }
    

    setClosestGeographicMapCellHistory(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, pathsList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).START); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(pathsList!.size()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" -> "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(pathsList)); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: setClosestGeographicMapCellHistory"); if (JThrowable.pending !== null) return;
    }
    

    trackTo(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null, dx: i32, dy: i32, reason: string | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(nextUnvisitedPathGeographicMapCellPosition)); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.positionStrings!.DX_LABEL); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(dx); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.positionStrings!.DY_LABEL); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(dy); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(reason); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: trackTo"); if (JThrowable.pending !== null) return;
    }
    

    turnTo(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, dx: i32, dy: i32, angleInfo: AngleInfo | null, angle: i32, movementAngle: NamedAngle | null, evading: bool, targetAngle: i32): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" steering - "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.positionStrings!.DX_LABEL); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(dx); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.positionStrings!.DY_LABEL); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(dy); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" angle: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(angle); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" movementAngle: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(movementAngle!.name); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.FORWARD_SLASH); if (JThrowable.pending !== null) return;
        stringBuffer!.appendshort(movementAngle!.getValue()); if (JThrowable.pending !== null) return;
        if (angleInfo != null) {
            let angleIncrement: i16 = jnp<AngleIncrementInfo | null>(angleInfo!.getAngleIncrementInfo()).getAngleIncrement(); if (JThrowable.pending !== null) return;
            stringBuffer!.append(" angleIncrement: "); if (JThrowable.pending !== null) return;
            stringBuffer!.appendshort(angleIncrement); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Evading: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendboolean(evading); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    doneMoving(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - done moving 0,0")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    closeEnough(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - close enough")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    movingLeft(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - allow movingLeft")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    movingRight(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - allow movingRight")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    movingUp(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - allow movingUp")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    movingDown(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - allow movingDown")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    currentMoveEnded(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - correct angle, but movement not needed for current deltas so reseting movement angle")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    evade(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - evade")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    rotateLeft(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - rotating left")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    rotateRight(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - rotating right")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    handle(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, movementAngle: NamedAngle | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - movementAngle: ")).append(movementAngle!.name)).append(this.commonSeps!.FORWARD_SLASH)).appendshort(movementAngle!.getValue())), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    noRotation(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" steering - Do not rotate")), this, this.TRACKTO_TURNTO); if (JThrowable.pending !== null) return;
    }
    

    notOnPath(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, geographicMapCellHistory: GeographicMapCellHistory | null, currentGeographicMapCellPosition: GeographicMapCellPosition | null, pathList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let stringUtil: StringUtil | null = StringUtil.getInstance(); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE)).appendint(geographicMapCellHistory!.getTotalVisited())).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE)).append(stringUtil!.toString1(currentGeographicMapCellPosition))).append(" - trying to move but not on path: ")).append(stringUtil!.toString1(pathList))), this, "turnTo"); if (JThrowable.pending !== null) return;
    }
}

