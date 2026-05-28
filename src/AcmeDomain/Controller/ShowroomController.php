<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ShowroomController extends AbstractController
{
    #[Route('/showroom', name: 'showroom', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('AcmeDomain/showroom/index.html.twig');
    }
}

