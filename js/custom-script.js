
$(document).ready(function()
{
    //faq section start
    $('.content-box').hide();
    $('.content-box.active').show();
    $('.faq-tab').click(function()
    {
        $('.faq-tab').removeClass('active');
        $(this).addClass('active');
        let target = $(this).data('target');
        $('.content-box').removeClass('active').hide();
        $('#' + target).addClass('active').fadeIn();
    });
    $('.q-header').click(function()
    {
        let ans = $(this).next('.q-ans');
        let icon = $(this).find('i');
        $('.q-ans').not(ans).slideUp();
        $('.q-header i').not(icon).removeClass('fa-minus-circle rotate').addClass('fa-plus-circle');
        ans.slideToggle(300);
        icon.toggleClass('fa-plus-circle fa-minus-circle');
        icon.toggleClass('rotate');
    });
    //order no button click
    $('.order-now-button, .hero-button, .offer-btn button').on('click', function() 
    {
        $('#orderModal').fadeIn(300);
    });
    $('.close-modal').on('click', function() 
    {
        $('#orderModal').fadeOut(300);
    });
    $(window).on('click', function(event) 
    {
        if ($(event.target).is('#orderModal')) 
        {
            $('#orderModal').fadeOut();
        }
    });
    //order now model start
    $('#orderForm').on('submit', function(e) 
    {
        e.preventDefault();
        let fullName = $('.form-input').eq(0).val().trim();
        let product = $('.form-input').eq(1).val();
        if (fullName === "") {
            alert("Error: Please enter your Full Name!");
            $('.form-input').eq(0).focus();
            return false;
        }
        if (product === "" || product === null || product === "-- Select Product --") 
        {
            alert("Error: Please select a product!");
            $('.form-input').focus();
            return false;
        }
        alert("Success! Thank you, " + fullName + ". Your order for " + product + " has been placed.");
        $('#orderForm')[0].reset();
        $('#orderModal').fadeOut();
    });
    //order now model end
    //sticky effect start
    $(window).scroll(function() 
    {
        if($(this).scrollTop() > 50) 
        {
            $('.header-section').addClass('is-sticky');
        } 
        else 
        {
            $('.header-section').removeClass('is-sticky');
        }

        $('.navbar-nav li a[href^="#"]').on('click', function(event) 
        {       
            var target = $(this.getAttribute('href'));           
            if (target.length) 
            {
                event.preventDefault();
                $('html, body').stop().animate({scrollTop: target.offset().top - 90}, 800);
            }
        });
    });
    //sticky effect end
    // youtube video
    $('.video-icon img').click(function() 
    {
       //$('#youtubeVideo').show().attr('src', $('#youtubeVideo').attr('src') + '&autoplay=1');
       let iframe = $('#youtubeVideo');
        if (iframe.is(':visible')) 
        {
            iframe.hide();
            let src = iframe.attr('src');
            iframe.attr('src', '');  
            iframe.attr('src', src); 
        } 
        else
        {
            iframe.show();
        }
    });
    //add to card button
    $('.btn-add-cart').click(function(e) {
        e.preventDefault();
        $('#cart-msg').addClass('show');
        // var toast = $('#cart-msg');
        // toast.addClass('show');
        setTimeout(function() {$('#cart-msg').removeClass('show');}, 3000);
    });
});
