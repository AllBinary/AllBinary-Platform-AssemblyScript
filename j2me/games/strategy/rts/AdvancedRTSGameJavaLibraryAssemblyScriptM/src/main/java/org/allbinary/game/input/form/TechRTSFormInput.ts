/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.input.form
// import org.allbinary.game.layer.RTSGameStrings
// import org.allbinary.game.layer.RTSInterface
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.TechnologyRTSInterfaceImageItem
// import org.allbinary.game.layer.capital.Capital
// import org.allbinary.game.rts.technology.event.TechEventHandler
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.media.audio.BuildingSound
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.hud.event.GameNotificationEvent
// import org.allbinary.game.layer.hud.event.GameNotificationEventHandler
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.audio.ErrorSound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface

@global export class TechRTSFormInput extends RTSFormInput {

    jclassName(): string {
        return "org.allbinary.game.input.form.TechRTSFormInput";
    }
    EVENT: AllBinaryEventObject | null = null;
    noMoneyGameNotificationEvent: GameNotificationEvent | null = null;

    jfields_TechRTSFormInput(): void {
    this.EVENT = new AllBinaryEventObject().jinit_AllBinaryEventObject_1(this);
    
    }
    

    jinit_TechRTSFormInput_1(groupInterface: StaticArray<Group | null> | null): TechRTSFormInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_RTSFormInput_1(groupInterface);
        this.jfields_TechRTSFormInput();
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).NO_MONEY, jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(2), basicColorFactory!.WHITE, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.noMoneyGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(allBinaryGameLayerManager);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        this.noMoneyGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
    }
    

    processGameSpecific(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, itemIndex: i32): void {
        if (JThrowable.pending !== null) return;
        super.process(layerManager); if (JThrowable.pending !== null) return;
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
        let stringMaker: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        let technologyRTSInterfaceImageItem: TechnologyRTSInterfaceImageItem | null = changetype<TechnologyRTSInterfaceImageItem | null>(item);
        let rtsInterface: RTSInterface | null = technologyRTSInterfaceImageItem!.getRtsInterface(); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp<StringMaker | null>(stringMaker!.append("isUpgradeable: ")).appendboolean(rtsInterface!.isUpgradeable())), this, commonStrings!.PROCESS); if (JThrowable.pending !== null) return;
        if (rtsInterface!.isUpgradeable()) { if (JThrowable.pending !== null) return;
            let cost: i32 = rtsInterface!.getUpgradeCost(); if (JThrowable.pending !== null) return;
            let capital: Capital | null = rtsPlayerLayerInterface!.getCapital(); if (JThrowable.pending !== null) return;
            stringMaker!.delete_(0, stringMaker!.length()); if (JThrowable.pending !== null) return;
            this.logUtil!.putF(JObject.jtoString(jnp<StringMaker | null>(jnp<StringMaker | null>(stringMaker!.appendint(cost)).append("<=")).appendint(capital!.getTotalMoney())), this, commonStrings!.PROCESS); if (JThrowable.pending !== null) return;
            if (cost <= capital!.getTotalMoney()) { if (JThrowable.pending !== null) return;
                rtsPlayerLayerInterface!.add(BuildingSound.getInstance()); if (JThrowable.pending !== null) return;
                capital!.removeMoney(cost); if (JThrowable.pending !== null) return;
                rtsInterface!.upgrade(); if (JThrowable.pending !== null) return;
                technologyRTSInterfaceImageItem!.update(); if (JThrowable.pending !== null) return;
                jnp<TechEventHandler | null>(TechEventHandler.getInstance()).fireEvent(this.EVENT); if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
                if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                    jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.noMoneyGameNotificationEvent); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

