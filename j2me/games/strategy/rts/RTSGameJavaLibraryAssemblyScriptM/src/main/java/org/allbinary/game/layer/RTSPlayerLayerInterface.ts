/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// import org.allbinary.game.ag.layer.hud.basic.notification.GameNotificationHudCompositeInterface
// import org.allbinary.game.input.BuildMenuCompositeInterface
// import org.allbinary.game.input.form.RTSFormInput
// import org.allbinary.game.layer.capital.Capital
// import org.allbinary.game.combat.destroy.event.DestroyedEventListenerInterface
// import org.allbinary.game.input.PlayerGameInputCompositeInterface
// import org.allbinary.game.tick.TickableInterface
// import org.allbinary.media.audio.Sound

@global export interface RTSPlayerLayerInterface extends GameNotificationHudCompositeInterface /* Java also extends BuildMenuCompositeInterface PlayerGameInputCompositeInterface DestroyedEventListenerInterface TickableInterface PathFindingLayerInterface */ {
    

    getCapital(): Capital | null;
    

    getRTSFormInput(): RTSFormInput | null;
    

    add(sound: Sound | null): void;
    

    getPlayerOwnedRTSLayers(): PlayerOwnedRTSLayers | null;
    

    implmentsArtificialIntelligenceCompositeInterface(): bool;

    getCurrentScrollSelectionForm(): ScrollSelectionForm | null;

    setCurrentScrollSelectionForm(p0: ScrollSelectionForm | null): void;

    getBuildingScrollSelectionForm(): ScrollSelectionForm | null;

    getPlayerGameInput(): PlayerGameInput | null;

    onDestroyed(p0: DestroyedEvent | null): void;

    processTick(p0: AllBinaryLayerManager | null): void;

    getEndGeographicMapCellPositionList(): BasicArrayList | null;

    shouldHandleStartSameAsEnd(): bool;

    getGeographicMapCellPositionArea(): GeographicMapCellPositionAreaBase | null;

    getHudPaintable(): SelectionHudPaintable | null;

    handleCost(p0: PathFindingLayerInterface | null): void;

    getParentLayer(): PathFindingLayerInterface | null;

    getRTSLayer2LogHelper(): RTSLayer2LogHelper | null;

    setTarget(p0: PathFindingLayerInterface | null): void;
}

