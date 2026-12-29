package AI_PROJECTS.WebsiteBuilder.controller;

import AI_PROJECTS.WebsiteBuilder.service.WebsiteBuilderService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class WebsiteBuilderController {

    private final WebsiteBuilderService websiteBuilderService;

    public WebsiteBuilderController(WebsiteBuilderService websiteBuilderService)
    {
        this.websiteBuilderService = websiteBuilderService;
    }

    @PostMapping("/website")
    public String createWebsite(@RequestBody String message)
    {
        return websiteBuilderService.createWebsite(message);
    }


}
