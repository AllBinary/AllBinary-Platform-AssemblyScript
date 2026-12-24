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
// package org.allbinary.game.configuration
// import javax.microedition.lcdui.Gauge

@global export class GameConfigurationGauge extends Gauge {

    jclassName(): string {
        return "org.allbinary.game.configuration.GameConfigurationGauge";
    }
    

    jinit_GameConfigurationGauge_1(gameConfiguration: GameConfiguration | null): GameConfigurationGauge {
        if (JThrowable.pending !== null) return this;
        super.jinit_Gauge_4(gameConfiguration!.getName(), jnp(gameConfiguration!.isModifiable()).booleanValue(), jnp(gameConfiguration!.getMaxValue()).intValue() - jnp(gameConfiguration!.getMinValue()).intValue(), jnp(gameConfiguration!.getValue()).intValue() - jnp(gameConfiguration!.getMinValue()).intValue()); if (JThrowable.pending !== null) return this;
        return this;
    }
}

