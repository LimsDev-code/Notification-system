local function sendNotif(data)
    SendNUIMessage({
        action = 'notify',
        data = data,
    })
end

RegisterNetEvent('notif:send', function(data)
    sendNotif(data)
end)

RegisterNUICallback('hideNotif', function(_, cb)
    cb('ok')
end)

exports('Send', function(title, message, type, duration)
    sendNotif({
        title = title,
        message = message,
        type = type or 'info',
        duration = duration or 5000,
    })
end)

RegisterCommand('testnotif', function(_, args)
    local type = args[1] or 'info'
    sendNotif({
        title = 'Test Notification',
        message = 'Ceci est une notification de type ' .. type,
        type = type,
        duration = 5000,
    })
end, false)

RegisterCommand('testallnotif', function()
    local types = { 'success', 'error', 'warning', 'info' }
    local messages = {
        success = 'Operation terminee avec succes',
        error = 'Une erreur est survenue',
        warning = 'Attention, action requise',
        info = 'Information importante',
    }
    for i, t in ipairs(types) do
        SetTimeout(i * 400, function()
            sendNotif({
                title = t:sub(1, 1):upper() .. t:sub(2),
                message = messages[t],
                type = t,
                duration = 6000,
            })
        end)
    end
end, false)
